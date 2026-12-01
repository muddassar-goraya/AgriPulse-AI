"""
AgriPulse AI - Database Schema and Repository
Implements the 5 core relational entities defined in SRS Section 08:
- Users (Roles: Farmer, GovOfficer, Student, Freelancer)
- CropScans (UUID, Coordinates, Disease_ID, Confidence, Sync_Status, Remedies)
- SurplusListings (Humanity Food Rescue bridge, Perishable alerts, NGO claims)
- Datasets_Models (Student AI Lab, Model benchmark metrics, Cryptographic certificates)
- ApiKeys (Freelancer Zero-Cost API Gateway, Quota management, Barter contributions)
"""

import sqlite3
import os
import json
import uuid
import hashlib
import time
from datetime import datetime, timedelta

DB_PATH = os.path.join(os.path.dirname(__file__), 'data', 'agripulse.db')

def get_connection():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    # 1. Users Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        role TEXT NOT NULL, -- Farmer, GovOfficer, Student, Freelancer
        email_or_phone TEXT,
        district TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    # 2. CropScans Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS crop_scans (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        farmer_name TEXT,
        crop_type TEXT NOT NULL,
        disease_id TEXT NOT NULL,
        disease_name TEXT NOT NULL,
        confidence REAL NOT NULL,
        severity TEXT NOT NULL, -- Low, Moderate, Critical
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        district TEXT NOT NULL,
        sync_status TEXT NOT NULL, -- local_cached, synced
        organic_remedy TEXT,
        chemical_remedy TEXT,
        fuzzed_lat REAL,
        fuzzed_lng REAL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    # 3. SurplusListings Table (Humanity Food Rescue Bridge)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS surplus_listings (
        id TEXT PRIMARY KEY,
        farmer_id TEXT,
        farmer_name TEXT NOT NULL,
        crop_type TEXT NOT NULL,
        weight_kg REAL NOT NULL,
        expiry_hours INTEGER NOT NULL,
        district TEXT NOT NULL,
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        contact_phone TEXT NOT NULL,
        voice_note_text TEXT,
        ngo_claimed INTEGER DEFAULT 0, -- 0 = Available, 1 = Claimed
        claimed_by_ngo TEXT,
        claimed_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    # 4. Datasets_Models Table (Student AI Lab)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS datasets_models (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL,
        student_name TEXT NOT NULL,
        university TEXT NOT NULL,
        model_name TEXT NOT NULL,
        framework TEXT NOT NULL, -- TFLite, ONNX, PyTorch
        target_crop TEXT NOT NULL,
        f1_score REAL NOT NULL,
        precision REAL NOT NULL,
        recall REAL NOT NULL,
        latency_ms REAL NOT NULL,
        model_size_mb REAL NOT NULL,
        cert_hash TEXT UNIQUE NOT NULL,
        status TEXT NOT NULL, -- Verified, Baseline, In-Review
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    # 5. ApiKeys Table (Freelancer Zero-Cost API Gateway)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS api_keys (
        id TEXT PRIMARY KEY,
        freelancer_id TEXT NOT NULL,
        freelancer_name TEXT NOT NULL,
        company_app_name TEXT NOT NULL,
        api_key TEXT UNIQUE NOT NULL,
        scopes TEXT NOT NULL, -- JSON array of scopes
        monthly_quota INTEGER DEFAULT 10000,
        quota_used INTEGER DEFAULT 0,
        contributions_count INTEGER DEFAULT 0,
        status TEXT DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    conn.commit()
    seed_initial_data(conn)
    conn.close()

def seed_initial_data(conn):
    cursor = conn.cursor()

    # Check if data exists
    cursor.execute('SELECT COUNT(*) FROM users')
    if cursor.fetchone()[0] > 0:
        return

    # Seed Users
    users = [
        ('usr_f01', 'Muhammad Aslam', 'Farmer', '+923001234567', 'Multan'),
        ('usr_f02', 'Allah Ditta', 'Farmer', '+923019876543', 'Bahawalpur'),
        ('usr_f03', 'Bashir Ahmed', 'Farmer', '+923023344556', 'Khanewal'),
        ('usr_f04', 'Ghulam Mustafa', 'Farmer', '+923035566778', 'Rahim Yar Khan'),
        ('usr_g01', 'Dr. Tariq Mahmood (Deputy Director Agri)', 'GovOfficer', 'tariq.agri@punjab.gov.pk', 'Multan Division'),
        ('usr_s01', 'Ayesha Malik (BSCS-2022-48)', 'Student', 'ayesha.ml@uettaxila.edu.pk', 'Rawalpindi'),
        ('usr_s02', 'Hamza Qureshi (MSDS-2023-12)', 'Student', 'hamza.q@nust.edu.pk', 'Islamabad'),
        ('usr_d01', 'Zeeshan Arshad (AgriTech Freelancer)', 'Freelancer', 'zeeshan@codesmith.dev', 'Lahore')
    ]
    cursor.executemany('INSERT INTO users VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)', users)

    # Seed Outbreak Scans (Concentrated in Multan / Khanewal to demonstrate 15+ farm outbreak alert)
    base_time = datetime.now()
    scans = []

    # High cluster in Multan (18 scans within 5km radius to trigger Early Warning Alert)
    multan_center = (30.1984, 71.4687)
    for i in range(18):
        scan_id = f"scn_mul_{i+1:02d}"
        f_lat = multan_center[0] + (i % 5 - 2) * 0.008
        f_lng = multan_center[1] + (i // 5 - 1) * 0.008
        time_offset = base_time - timedelta(hours=i * 2 + 1)
        scans.append((
            scan_id, 'usr_f01', 'Muhammad Aslam', 'Cotton',
            'clcuv_01', 'Cotton Leaf Curl Virus (CLCuV)', 0.94 + (i % 5) * 0.01,
            'Critical', f_lat, f_lng, 'Multan', 'synced',
            'Neem seed kernel extract (5%) spray every 5 days; remove and burn infected weeds.',
            'Imidacloprid 200SL @ 60ml/acre or Diafenthiuron 500SC @ 200ml/acre for whitefly vector control.',
            round(f_lat, 2), round(f_lng, 2), time_offset.strftime('%Y-%m-%d %H:%M:%S')
        ))

    # Khanewal wheat rust cluster
    khanewal_center = (30.3017, 71.9321)
    for i in range(8):
        scan_id = f"scn_khw_{i+1:02d}"
        f_lat = khanewal_center[0] + (i % 4 - 2) * 0.01
        f_lng = khanewal_center[1] + (i // 4) * 0.01
        scans.append((
            scan_id, 'usr_f03', 'Bashir Ahmed', 'Wheat',
            'wht_rust_02', 'Wheat Yellow Stripe Rust', 0.91 + (i % 4) * 0.02,
            'Critical', f_lat, f_lng, 'Khanewal', 'synced',
            'Wood ash dust in early morning; Trichoderma viride bio-fungicide @ 2.5kg/acre.',
            'Propiconazole 25% EC (Tilt) @ 200ml/acre in 100 liters water; repeat after 14 days.',
            round(f_lat, 2), round(f_lng, 2), (base_time - timedelta(hours=10 + i)).strftime('%Y-%m-%d %H:%M:%S')
        ))

    # Rahim Yar Khan Mango Anthracnose
    scans.append((
        'scn_ryk_01', 'usr_f04', 'Ghulam Mustafa', 'Mango',
        'mng_anth_03', 'Mango Anthracnose Leaf Spot', 0.89,
        'Moderate', 28.4212, 70.2989, 'Rahim Yar Khan', 'synced',
        'Prune dead twigs; spray Copper Oxychloride 50 WP organic formulation.',
        'Carbendazim 50 WP @ 1g/liter water during pre-flowering and fruit development.',
        28.42, 70.30, (base_time - timedelta(hours=5)).strftime('%Y-%m-%d %H:%M:%S')
    ))

    # Healthy controls
    scans.append((
        'scn_fai_01', 'usr_f02', 'Allah Ditta', 'Wheat',
        'hlth_00', 'Healthy Crop (No Disease Detected)', 0.98,
        'Low', 31.4504, 73.1350, 'Faisalabad', 'synced',
        'Maintain balanced NPK fertilization and proper furrow irrigation scheduling.',
        'No chemical application required. Preserve beneficial predator fauna.',
        31.45, 73.14, (base_time - timedelta(hours=2)).strftime('%Y-%m-%d %H:%M:%S')
    ))

    cursor.executemany('''
    INSERT INTO crop_scans VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', scans)

    # Seed Surplus Listings (Humanity Food Rescue Bridge)
    surplus = [
        ('surp_01', 'usr_f01', 'Muhammad Aslam', 'Fresh Tomatoes', 350.0, 24, 'Multan',
         30.1850, 71.4820, '+923001234567',
         'Bumper tomato harvest, 350 kg ripe perishable fruit available immediately for Dastarkhwan.',
         0, None, None, (base_time - timedelta(hours=3)).strftime('%Y-%m-%d %H:%M:%S')),
        ('surp_02', 'usr_f03', 'Bashir Ahmed', 'Green Chilies & Spinach', 180.0, 36, 'Khanewal',
         30.2950, 71.9280, '+923023344556',
         'Surplus green vegetables ready for distribution to community kitchens.',
         1, 'Saylani Welfare Trust - Khanewal Chapter', (base_time - timedelta(hours=1)).strftime('%Y-%m-%d %H:%M:%S'),
         (base_time - timedelta(hours=6)).strftime('%Y-%m-%d %H:%M:%S')),
        ('surp_03', 'usr_f04', 'Ghulam Mustafa', 'Fresh Chaunsa Mangoes (C-Grade)', 500.0, 48, 'Rahim Yar Khan',
         28.4350, 70.3120, '+923035566778',
         'Slightly bruised export-rejected sweet mangoes, perfectly edible and ripe for orphanage consumption.',
         0, None, None, (base_time - timedelta(hours=1)).strftime('%Y-%m-%d %H:%M:%S'))
    ]
    cursor.executemany('''
    INSERT INTO surplus_listings VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', surplus)

    # Seed Student Benchmarked Models
    models = [
        ('mdl_tfl_01', 'usr_s01', 'Ayesha Malik', 'UET Taxila',
         'AgriNet-MobileNetV3-Quantized', 'TFLite (INT8)', 'Cotton & Wheat',
         0.942, 0.948, 0.936, 285.4, 4.2,
         hashlib.sha256(b'AgriNet-MobileNetV3-Ayesha-UET-2026').hexdigest()[:32],
         'Verified', (base_time - timedelta(days=4)).strftime('%Y-%m-%d %H:%M:%S')),
        ('mdl_onnx_02', 'usr_s02', 'Hamza Qureshi', 'NUST Islamabad',
         'YOLOv8-Nano-LeafLesion', 'ONNX Runtime', 'Wheat Rust & Blight',
         0.928, 0.931, 0.925, 342.1, 6.8,
         hashlib.sha256(b'YOLOv8-Nano-Hamza-NUST-2026').hexdigest()[:32],
         'Verified', (base_time - timedelta(days=2)).strftime('%Y-%m-%d %H:%M:%S'))
    ]
    cursor.executemany('''
    INSERT INTO datasets_models VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', models)

    # Seed Freelancer API Keys
    api_keys = [
        ('key_01', 'usr_d01', 'Zeeshan Arshad', 'KisanDost Mobile Suite',
         'agp_live_8f7b2a9e4d1c0b3e5a6f',
         json.dumps(['crop_ai:classify', 'gis:outbreak_data', 'weather:agri_indices']),
         10000, 2450, 2, 'active', (base_time - timedelta(days=12)).strftime('%Y-%m-%d %H:%M:%S')),
        ('key_02', 'usr_d02', 'Fatima Zahra', 'AgriLogix Delivery Gateway',
         'agp_live_3c9e1b7a5d0e4f2a8c6b',
         json.dumps(['surplus:feed', 'gis:tehsil_polygons']),
         10000, 10240, 1, 'barter_due', (base_time - timedelta(days=30)).strftime('%Y-%m-%d %H:%M:%S'))
    ]
    cursor.executemany('''
    INSERT INTO api_keys VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', api_keys)

    conn.commit()

if __name__ == '__main__':
    init_db()
    print("AgriPulse AI database initialized with sample seed data successfully.")

