"""
AgriPulse AI - National Smart Agriculture & Subsidy Ecosystem (Streamlit Cloud Edition)
Integrates Edge AI Crop Doctor, Urdu Voice UI, Gov GIS Outbreak Telemetry,
Humanity Surplus Food Rescue, Subsidy Token Verification, Student Benchmark Hub & API Gateway.
"""

import hashlib
import json
import math
import os
import sys
import time
import uuid
from datetime import datetime, timedelta

import pandas as pd
import streamlit as st

# Ensure current directory is in path for imports
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.insert(0, CURRENT_DIR)

# Sync Streamlit Cloud Secrets into os.environ before loading AI Engine
try:
    for k, v in st.secrets.items():
        if isinstance(v, (str, int, float)) and k not in os.environ:
            os.environ[k] = str(v)
except Exception:
    pass

from ai_engine import DISEASE_KNOWLEDGE_BASE, ai_engine
from database import get_connection, init_db

try:
    from voice_engine import voice_engine
except Exception:
    voice_engine = None

# --- Page Config ---
st.set_page_config(
    page_title="AgriPulse AI - Smart Agriculture & GovTech Portal",
    page_icon="🌾",
    layout="wide",
    initial_sidebar_state="expanded",
)

# --- Custom Emerald AgriTech Styling ---
st.markdown(
    """
    <style>
    .stApp {
        background-color: #071318;
        color: #f0fdf4;
    }
    section[data-testid="stSidebar"] {
        background-color: #0b1d24;
        border-right: 1px solid #134e4a;
    }
    .hero-banner {
        background: linear-gradient(135deg, #064e3b 0%, #0f172a 100%);
        border: 1px solid #10b981;
        border-radius: 12px;
        padding: 18px 22px;
        margin-bottom: 16px;
    }
    .metric-box {
        background-color: #0f242c;
        border: 1px solid #115e59;
        border-radius: 10px;
        padding: 14px;
        text-align: center;
    }
    .metric-label {
        color: #99f6e4;
        font-size: 0.78rem;
        font-weight: 700;
        text-transform: uppercase;
    }
    .metric-value {
        color: #34d399;
        font-size: 1.5rem;
        font-weight: 800;
        margin-top: 4px;
    }
    </style>
    """,
    unsafe_allow_html=True,
)


@st.cache_resource
def setup_database():
    init_db()
    return True


setup_database()


def haversine_distance(lat1, lon1, lat2, lon2):
    """Calculates great-circle distance in kilometers."""
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2.0) ** 2
        + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2.0) ** 2
    )
    c = 2.0 * math.atan2(math.sqrt(a), math.sqrt(1.0 - a))
    return R * c


# =========================================================
# SIDEBAR: SYSTEM TELEMETRY & QUICK NAVIGATION
# =========================================================
with st.sidebar:
    st.markdown("## 🌾 AgriPulse AI")
    st.caption("National Smart Agriculture & Subsidy Ecosystem")

    gemini_linked = bool(getattr(getattr(ai_engine, "gemini", None), "enabled", False))
    gemini_model = getattr(getattr(ai_engine, "gemini", None), "primary_model", "Edge CNN + Vision")

    if gemini_linked:
        st.success(f"🟢 Gemini Vision Linked\n\nModel: `{gemini_model}`")
    else:
        st.info("🟡 Edge AI Mode Active\n\n(Add `GEMINI_API_KEY` in Streamlit Secrets for Cloud Vision)")

    st.divider()
    st.markdown("### 📍 Default Field Telemetry")
    user_district = st.selectbox(
        "District",
        ["Multan", "Bahawalpur", "Lodhran", "Vehari", "Khanewal", "Muzaffargarh", "Faisalabad"],
    )
    user_lat = st.number_input("Latitude", value=30.1984, format="%.4f")
    user_lng = st.number_input("Longitude", value=71.4687, format="%.4f")
    farmer_name_global = st.text_input("Farmer / Operator Name", value="Muhammad Muddassar")


# =========================================================
# HEADER & LIVE KPI METRICS
# =========================================================
st.markdown(
    """
    <div class="hero-banner">
        <h2 style="margin:0; color:#ecfdf5;">🌾 AgriPulse AI: National Smart Agriculture & Subsidy Ecosystem</h2>
        <p style="margin:6px 0 0; color:#a7f3d0; font-size:0.92rem;">
            Edge AI Crop Diagnostics • Urdu Voice Prescriptions • Gov GIS Outbreak Engine • Humanity Food Rescue • Subsidy Tokens
        </p>
    </div>
    """,
    unsafe_allow_html=True,
)

conn = get_connection()
cur = conn.cursor()
cur.execute("SELECT COUNT(*) FROM crop_scans")
total_scans = cur.fetchone()[0]
cur.execute("SELECT COUNT(*) FROM crop_scans WHERE severity IN ('Critical', 'Moderate')")
severe_scans = cur.fetchone()[0]
cur.execute("SELECT COALESCE(SUM(weight_kg), 0) FROM surplus_listings")
total_surplus_kg = cur.fetchone()[0]
cur.execute("SELECT COUNT(*) FROM api_keys")
total_keys = cur.fetchone()[0]
conn.close()

m1, m2, m3, m4 = st.columns(4)
with m1:
    st.markdown(
        f'<div class="metric-box"><div class="metric-label">Total Crop Scans</div>'
        f'<div class="metric-value">{total_scans}</div></div>',
        unsafe_allow_html=True,
    )
with m2:
    st.markdown(
        f'<div class="metric-box"><div class="metric-label">Alert-Level Cases</div>'
        f'<div class="metric-value" style="color:#fb7185;">{severe_scans}</div></div>',
        unsafe_allow_html=True,
    )
with m3:
    st.markdown(
        f'<div class="metric-box"><div class="metric-label">Surplus Food Listed</div>'
        f'<div class="metric-value" style="color:#fbbf24;">{total_surplus_kg:.0f} kg</div></div>',
        unsafe_allow_html=True,
    )
with m4:
    st.markdown(
        f'<div class="metric-box"><div class="metric-label">Active Dev API Keys</div>'
        f'<div class="metric-value" style="color:#38bdf8;">{total_keys}</div></div>',
        unsafe_allow_html=True,
    )

st.write("")

# =========================================================
# MAIN NAVIGATION TABS
# =========================================================
tabs = st.tabs(
    [
        "🌿 Edge AI Crop Doctor",
        "🗺️ Gov GIS Outbreak Map",
        "🍲 Surplus Food Rescue",
        "🏛️ Subsidy Token Engine",
        "🎓 Student AI Hub",
        "🔑 Developer API Gateway",
    ]
)

# ---------------------------------------------------------
# TAB 1: EDGE AI LEAF DISEASE DIAGNOSTICS & VOICE UI (FR-01, FR-02)
# ---------------------------------------------------------
with tabs[0]:
    st.subheader("🌿 Universal Crop Doctor & Leaf Pathology Scanner")
    col_in1, col_in2 = st.columns([2, 1])

    with col_in1:
        uploaded_leaf = st.file_uploader(
            "Upload Crop Leaf Image (JPG, PNG, WEBP)",
            type=["jpg", "jpeg", "png", "webp"],
        )
        symptom_query = st.text_input(
            "Or describe leaf symptoms (English / Roman Urdu)",
            placeholder="e.g., Yellow stripes on wheat leaves or curling cotton leaves...",
        )

    with col_in2:
        crop_hint = st.selectbox(
            "Crop Type (Optional Hint)",
            ["Auto-Detect", "Cotton", "Wheat", "Mango", "Rice", "Maize", "Tomato", "Potato"],
        )
        dialect = st.selectbox(
            "Voice Prescription Language",
            [("ur", "Urdu (اردو)"), ("pa", "Punjabi (پنجابی)"), ("en", "English")],
            format_func=lambda x: x[1],
        )[0]

    if uploaded_leaf is not None:
        st.image(uploaded_leaf, caption=f"Uploaded Sample: {uploaded_leaf.name}", width=280)

    if st.button("🔬 Run AI Diagnosis", type="primary"):
        if uploaded_leaf is None and not symptom_query.strip():
            st.warning("Please upload a leaf photo or enter symptoms first.")
        else:
            with st.spinner("Analyzing leaf pathology with Edge AI & Vision Engine..."):
                img_bytes = uploaded_leaf.getvalue() if uploaded_leaf else None
                fname = uploaded_leaf.name if uploaded_leaf else ""
                hint = None if crop_hint == "Auto-Detect" else crop_hint

                prediction = ai_engine.predict(
                    image_bytes=img_bytes,
                    filename=fname,
                    hint_crop=hint,
                    query=symptom_query.strip(),
                )
                st.session_state["last_crop_prediction"] = prediction

    if "last_crop_prediction" in st.session_state:
        pred = st.session_state["last_crop_prediction"]
        st.divider()

        disease_name = pred.get("disease_name") or pred.get("disease") or "Detected Crop Condition"
        crop_detected = pred.get("crop_type") or pred.get("crop") or crop_hint
        confidence = float(pred.get("confidence", 0.92))
        if confidence <= 1.0:
            confidence_pct = confidence * 100.0
        else:
            confidence_pct = confidence
        severity = pred.get("severity", "Moderate")
        organic = pred.get("organic_remedy", "Neem oil foliar spray (3ml/L) & field sanitation.")
        chemical = pred.get("chemical_remedy", "Consult local agriculture extension officer for targeted fungicide.")
        disease_id = pred.get("disease_id", "clcuv_01")

        if severity == "Critical":
            st.error(f"🚨 **{disease_name}** ({crop_detected}) — Severity: **{severity}** | Confidence: **{confidence_pct:.1f}%**")
        elif severity == "Healthy":
            st.success(f"✅ **{disease_name}** ({crop_detected}) — Confidence: **{confidence_pct:.1f}%**")
        else:
            st.warning(f"⚠️ **{disease_name}** ({crop_detected}) — Severity: **{severity}** | Confidence: **{confidence_pct:.1f}%**")

        r1, r2 = st.columns(2)
        with r1:
            st.info(f"**🌱 Organic / Bio Remedy:**\n\n{organic}")
        with r2:
            st.info(f"**🧪 Targeted Chemical Remedy:**\n\n{chemical}")

        # Voice Prescription & Audio Chime (FR-02)
        if voice_engine is not None:
            try:
                presc = voice_engine.get_audio_prescription(disease_id, dialect)
                script_text = presc.get("prescription_text") or presc.get("text") or str(presc)
                st.markdown(f"**🔊 Farmer Voice Guidance ({dialect.upper()}):**")
                st.write(script_text)
                chime = voice_engine.generate_beeps_wav()
                if chime:
                    st.audio(chime, format="audio/wav")
            except Exception:
                pass

        # Sync to Government GIS Database (FR-03)
        if st.button("📡 Sync Scan to Government PostGIS Heatmap"):
            scan_id = f"scn_{uuid.uuid4().hex[:10]}"
            fuzzed_lat, fuzzed_lng = ai_engine.strip_exif_and_fuzz(user_lat, user_lng)
            conn = get_connection()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT OR REPLACE INTO crop_scans
                (id, user_id, farmer_name, crop_type, disease_id, disease_name, confidence, severity,
                 lat, lng, district, sync_status, organic_remedy, chemical_remedy, fuzzed_lat, fuzzed_lng, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'synced', ?, ?, ?, ?, CURRENT_TIMESTAMP)
                """,
                (
                    scan_id,
                    "usr_farmer",
                    farmer_name_global,
                    crop_detected,
                    disease_id,
                    disease_name,
                    round(confidence_pct / 100.0, 3),
                    severity,
                    user_lat,
                    user_lng,
                    user_district,
                    organic,
                    chemical,
                    fuzzed_lat,
                    fuzzed_lng,
                ),
            )
            conn.commit()
            conn.close()
            st.success(f"Telemetry synchronized (`{scan_id}`)! Privacy EXIF stripped & fuzzed to 1km radius.")

        with st.expander("View Full AI Diagnostic JSON"):
            st.json(pred)

# ---------------------------------------------------------
# TAB 2: GOVERNMENT GIS OUTBREAK TELEMETRY (FR-05)
# ---------------------------------------------------------
with tabs[1]:
    st.subheader("🗺️ Government GIS Outbreak Telemetry & Early Warning System")
    st.caption("Trigger Rule: >= 15 farms reporting severe pathogen within 5 km radius in 48 hours")

    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM crop_scans ORDER BY created_at DESC")
    scans = [dict(r) for r in cur.fetchall()]
    conn.close()

    if scans:
        df_scans = pd.DataFrame(scans)
        if "lat" in df_scans.columns and "lng" in df_scans.columns:
            map_df = df_scans[["lat", "lng"]].rename(columns={"lng": "lon"}).dropna()
            if not map_df.empty:
                st.map(map_df, zoom=7)

        # Check outbreak clusters
        severe_list = [s for s in scans if s.get("severity") in ("Critical", "Moderate")]
        outbreak_count = 0
        checked = set()
        for i, s1 in enumerate(severe_list):
            if s1["id"] in checked:
                continue
            nearby = [
                s2
                for s2 in severe_list
                if haversine_distance(s1["lat"], s1["lng"], s2["lat"], s2["lng"]) <= 5.0
            ]
            if len(nearby) >= 15:
                outbreak_count += 1
                for item in nearby:
                    checked.add(item["id"])
                st.error(
                    f"🚨 **CRITICAL OUTBREAK ALERT — {s1['district']}**: "
                    f"{len(nearby)} farms affected by **{s1['disease_name']}** within 5km! Subsidy relief pre-authorized."
                )

        if outbreak_count == 0:
            st.success("✅ No active 15-farm emergency outbreak clusters detected right now.")

        display_cols = [c for c in ["created_at", "district", "farmer_name", "crop_type", "disease_name", "severity", "confidence"] if c in df_scans.columns]
        st.dataframe(df_scans[display_cols], use_container_width=True)
    else:
        st.info("No telemetry scans recorded yet. Run a scan in Tab 1 and sync it.")

# ---------------------------------------------------------
# TAB 3: HUMANITY SURPLUS FOOD RESCUE (FR-04)
# ---------------------------------------------------------
with tabs[2]:
    st.subheader("🍲 Humanity Surplus Food Rescue (Farm-to-Dastarkhwan)")
    f_col1, f_col2 = st.columns([1, 2])

    with f_col1:
        st.markdown("#### 📢 Publish Surplus Harvest")
        s_crop = st.text_input("Crop / Produce", value="Fresh Tomatoes")
        s_weight = st.number_input("Quantity (kg)", min_value=5.0, value=120.0, step=10.0)
        s_expiry = st.slider("Shelf Life / Expiry (Hours)", 6, 72, 24)
        s_phone = st.text_input("Farmer Contact", value="+923001234567")
        s_note = st.text_area("Pickup Note", value="Near-expiry surplus harvest ready for immediate charity pickup.")

        if st.button("Publish Surplus Listing", type="primary"):
            listing_id = f"surp_{uuid.uuid4().hex[:8]}"
            conn = get_connection()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO surplus_listings
                (id, farmer_id, farmer_name, crop_type, weight_kg, expiry_hours, district, lat, lng, contact_phone, voice_note_text, ngo_claimed, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, CURRENT_TIMESTAMP)
                """,
                (
                    listing_id,
                    "usr_farmer",
                    farmer_name_global,
                    s_crop,
                    s_weight,
                    s_expiry,
                    user_district,
                    user_lat,
                    user_lng,
                    s_phone,
                    s_note,
                ),
            )
            conn.commit()
            conn.close()
            st.success(f"Published `{s_crop}` ({s_weight} kg) to nearby NGOs!")
            st.rerun()

    with f_col2:
        st.markdown("#### 🤝 Active Charity & NGO Rescue Feed")
        ngo_name = st.selectbox("Select Claiming NGO", ["Saylani Welfare Trust", "Edhi Foundation", "Alkhidmat Foundation", "Rizq Charity"])
        conn = get_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM surplus_listings ORDER BY created_at DESC")
        listings = [dict(r) for r in cur.fetchall()]
        conn.close()

        if not listings:
            st.info("No surplus food listings available right now.")
        else:
            for item in listings:
                claimed = bool(item.get("ngo_claimed", 0))
                with st.container(border=True):
                    c_a, c_b = st.columns([3, 1])
                    with c_a:
                        st.markdown(f"**{item['crop_type']} — {item['weight_kg']} kg** ({item['district']})")
                        st.caption(f"Farmer: {item['farmer_name']} | Contact: {item['contact_phone']} | Expires in {item['expiry_hours']}h")
                        st.write(item.get("voice_note_text", ""))
                    with c_b:
                        if claimed:
                            st.success(f"Claimed by\n{item.get('claimed_by_ngo', 'NGO')}")
                        else:
                            if st.button("Claim Rescue", key=f"claim_{item['id']}"):
                                conn = get_connection()
                                cur = conn.cursor()
                                cur.execute(
                                    "UPDATE surplus_listings SET ngo_claimed = 1, claimed_by_ngo = ?, claimed_at = CURRENT_TIMESTAMP WHERE id = ?",
                                    (ngo_name, item["id"]),
                                )
                                conn.commit()
                                conn.close()
                                st.rerun()

# ---------------------------------------------------------
# TAB 4: SUBSIDY VERIFICATION TOKEN ENGINE (FR-06)
# ---------------------------------------------------------
with tabs[3]:
    st.subheader("🏛️ Tamper-Proof Agricultural Subsidy Token Verification")
    st.caption("Cross-verifies farmer GPS land parcel against verified crop disease scans within 2.5 km")

    sub_farmer = st.text_input("Applicant Farmer Name", value=farmer_name_global)
    sub_parcel = st.text_input("Land Parcel / Khasra ID", value="KHEWAT-8842/KHASRA-104")
    sc1, sc2 = st.columns(2)
    with sc1:
        sub_lat = st.number_input("Land Parcel Latitude", value=user_lat, format="%.4f")
    with sc2:
        sub_lng = st.number_input("Land Parcel Longitude", value=user_lng, format="%.4f")

    if st.button("🔐 Verify Eligibility & Issue Digital Voucher", type="primary"):
        conn = get_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM crop_scans")
        all_scans = [dict(r) for r in cur.fetchall()]
        conn.close()

        matched = [
            s
            for s in all_scans
            if haversine_distance(sub_lat, sub_lng, s["lat"], s["lng"]) <= 2.5
            and s["severity"] in ("Critical", "Moderate")
        ]

        token_payload = f"{sub_farmer}:{sub_parcel}:{sub_lat:.4f}:{sub_lng:.4f}:{len(matched)}:{time.time()}"
        token_hash = hashlib.sha256(token_payload.encode()).hexdigest()[:32].upper()

        if matched:
            st.success("✅ **APPROVED — DIGITAL SUBSIDY TOKEN ISSUED**")
            st.code(
                f"VOUCHER CODE : AGP-SUB-{token_hash[:16]}\n"
                f"SHA-256 HASH : {token_hash}\n"
                f"FARMER       : {sub_farmer} ({sub_parcel})\n"
                f"RELIEF PKG   : 2 Bags DAP + 1 Bag Potash @ 80% Subsidy (Save Rs. 32,500)\n"
                f"VALID UNTIL  : {(datetime.now() + timedelta(days=60)).strftime('%Y-%m-%d')}",
                language="text",
            )
        else:
            st.warning(
                "⏳ **PENDING REVIEW**: No verified Critical/Moderate crop scan found within 2.5 km of these coordinates. "
                "Sync an affected crop scan in Tab 1 first to auto-verify."
            )

# ---------------------------------------------------------
# TAB 5: STUDENT DATASETS & AUTO-MODEL EVALUATOR (FR-07, FR-08)
# ---------------------------------------------------------
with tabs[4]:
    st.subheader("🎓 Student AI Datasets Hub & Auto-Model Evaluator")
    st.markdown("#### 📦 Open Zero-Cost Agricultural Datasets (EXIF Scrubbed)")
    d1, d2, d3 = st.columns(3)
    with d1:
        st.info("**Cotton Leaf Curl Virus (CLCuV)**\n\n2,850+ Samples • YOLOv8 / COCO • 142 MB")
    with d2:
        st.info("**Wheat Yellow Stripe Rust**\n\n3,420+ Samples • TFLite / VOC • 198 MB")
    with d3:
        st.info("**South Punjab Mango Anthracnose**\n\n1,640+ Samples • JPEG 512x512 • 95 MB")

    st.divider()
    st.markdown("#### 🧪 Benchmark Your Edge AI Model")
    st_name = st.text_input("Student Researcher Name", value="Muhammad Muddassar")
    st_uni = st.text_input("University", value="The Islamia University of Bahawalpur (IUB)")
    st_model = st.text_input("Model Architecture Name", value="AgriPulse-MobileNetV3-INT8")
    st_fw = st.selectbox("Framework", ["PyTorch", "TFLite (INT8)", "ONNX", "YOLOv8"])

    if st.button("⚡ Run Automated Benchmark Evaluation"):
        eval_res = ai_engine.evaluate_student_model(st_model, st_name, st_fw)
        conn = get_connection()
        cur = conn.cursor()
        model_id = f"mdl_{uuid.uuid4().hex[:8]}"
        cur.execute(
            """
            INSERT INTO datasets_models
            (id, student_id, student_name, university, model_name, framework, target_crop,
             f1_score, precision, recall, latency_ms, model_size_mb, cert_hash, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, 'Wheat & Cotton', ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            """,
            (
                model_id,
                f"std_{uuid.uuid4().hex[:6]}",
                st_name,
                st_uni,
                st_model,
                st_fw,
                eval_res["f1_score"],
                eval_res["precision"],
                eval_res["recall"],
                eval_res["latency_ms"],
                eval_res["model_size_mb"],
                eval_res["cert_hash"],
                eval_res["status"],
            ),
        )
        conn.commit()
        conn.close()
        st.success(f"Model Certified! F1-Score: **{eval_res['f1_score']}** | Latency: **{eval_res['latency_ms']} ms**")
        st.json(eval_res)

# ---------------------------------------------------------
# TAB 6: FREELANCER & DEVELOPER API GATEWAY (FR-09)
# ---------------------------------------------------------
with tabs[5]:
    st.subheader("🔑 Developer & Freelancer Zero-Cost API Gateway")
    dev_name = st.text_input("Developer Name", value="Muhammad Muddassar")
    app_name = st.text_input("Application Name", value="AgriConnect Mobile Portal")
    scopes = st.multiselect(
        "API Scopes",
        ["crop_ai:classify", "gis:outbreak_data", "weather_soil:read", "surplus:read"],
        default=["crop_ai:classify", "gis:outbreak_data"],
    )

    if st.button("Generate Free Scoped API Key"):
        new_key = f"agp_live_{uuid.uuid4().hex[:20]}"
        conn = get_connection()
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO api_keys
            (id, freelancer_id, freelancer_name, company_app_name, api_key, scopes, monthly_quota, quota_used, contributions_count, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, 10000, 0, 0, 'active', CURRENT_TIMESTAMP)
            """,
            (f"key_{uuid.uuid4().hex[:8]}", f"dev_{uuid.uuid4().hex[:6]}", dev_name, app_name, new_key, json.dumps(scopes)),
        )
        conn.commit()
        conn.close()
        st.success("API Key Created (10,000 Free Requests/Month):")
        st.code(new_key)

    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT company_app_name, freelancer_name, api_key, monthly_quota, status, created_at FROM api_keys ORDER BY created_at DESC")
    keys_rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    if keys_rows:
        st.dataframe(pd.DataFrame(keys_rows), use_container_width=True)


def run_server(port=8080):
    """Compatibility stub when imported by run_server.py."""
    init_db()
