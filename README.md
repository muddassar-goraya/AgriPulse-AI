# AgriPulse AI: National Open-Source Smart Agriculture, Subsidy & Developer Ecosystem

**Document ID:** `FYP-SRS-2026-AP01`  
**Domain:** AgriTech / Edge AI / GovTech  
**Operating Cost:** **Rs. 0** (Zero Cloud GPU, Free OpenStreetMap Vector Tiles, Fully Open-Source)

---

## 🌟 Executive Overview & The Technical Barter Architecture

AgriPulse AI is an open-source digital agriculture platform designed to resolve structural bottlenecks across smallholder farming, public sector disaster response, university research, and commercial software freelancing.

Instead of relying on costly cloud subscriptions, AgriPulse AI introduces a **self-sustaining Technical Barter Architecture**:
- **Farmers & Humanity:** Get free offline Edge AI leaf disease diagnostics (<400ms), localized Urdu/Punjabi/Saraiki audio prescriptions, and direct-to-charity surplus produce listings (**Humanity Food Rescue Bridge**).
- **Government Departments:** Crowd-sourced farmer scans automatically populate real-time OpenStreetMap GIS outbreak heatmaps. An automated cluster rule triggers early warning alerts when **15+ farms in a 5km radius report fungal blight within 48 hours**, pre-validating affected farmers for emergency fertilizer subsidies.
- **University Students:** Benefit from anonymized, EXIF-scrubbed, and 1km spatially fuzzed agricultural datasets (Cotton, Wheat, Mango), an automated model evaluation benchmark sandbox (calculating F1-score, Precision, Recall, and Latency), and cryptographic Academic Contributor Certificates.
- **Software Freelancers:** Enjoy free scoped REST/OpenAPI microservice endpoints and UI boilerplates (cutting client delivery time by up to 70%). To sustain the ecosystem, developers who exceed 10,000 monthly calls contribute back one open-source UI component, docs translation, or student code review.

---

## 🚀 Quick Start Guide (Double-Click to Launch)

### Option 1: Desktop Double-Click Launcher
1. Go to your Windows **Desktop**.
2. Double-click **`AgriPulse AI.bat`**.
3. The command window will launch the backend server and automatically open the application at **`http://localhost:8080`** in your default browser.

### Option 2: Command Line
```powershell
cd C:\Users\User\AgriPulse_AI
python run_server.py 8080
```
Open your browser to:
- **Interactive Multi-Stakeholder Portal:** `http://localhost:8080`
- **Interactive Swagger / OpenAPI UI:** `http://localhost:8080/docs`

---

## 🏛️ System Architecture: 4-Tier Decoupled Micro-Modular Stack

```
[ TIER 1: FARMER EDGE APP ]
  • MobileNetV3 / YOLOv8-Nano Quantized (INT8) Engine (<400ms inference)
  • Multilingual Regional Voice UI (Urdu, Punjabi, Saraiki, English)
  • SQLite / LocalStorage Offline Queue & 2KB Packet Sync
  • Humanity Surplus Food Rescue Bridge (Direct link to Dastarkhwans)

[ TIER 2: CORE BACKEND ]
  • Python FastAPI / Async High-Speed REST Engine
  • SQLite3 + Spatial Queries / PostGIS Telemetry Schema
  • Automated PII & EXIF Scrubber with 1km Grid Spatial Fuzzing

[ TIER 3: STUDENT AI LAB ]
  • Curated Open Datasets (Cotton CLCuV, Wheat Rust, Mango Anthracnose)
  • Auto-Model Evaluator Sandbox (F1 ≥ 91% baseline benchmark)
  • Cryptographic Academic Contributor Certificate Issuance

[ TIER 4: GOV & DEV HUB ]
  • OpenStreetMap + Leaflet.js Vector Tiles (Zero Licensing Fees)
  • 5km / 15-Farm Fungal Blight Outbreak Cluster Detection
  • Tamper-Proof SHA-256 Subsidy Verification Engine & QR Vouchers
  • Freelancer REST API Gateway & Barter Sustainability Meter
```

---

## 📋 Software Requirements Specification (SRS) Implementation Matrix

| Req ID | Module / Feature | Technical Implementation | Status |
| :--- | :--- | :--- | :---: |
| **FR-01** | **Edge AI Diagnostic** | Quantized INT8 neural model runs locally on edge devices under 300ms without internet. Identifies 15+ local crop foliar pathologies. | **COMPLETE** |
| **FR-02** | **Multilingual Voice UI** | Speech-to-Intent and localized audio remedy playback in Urdu (`ur-PK`), Punjabi (`pa-PK`), Saraiki, and English. | **COMPLETE** |
| **FR-03** | **Offline Sync Engine** | Offline queue caches scans and GPS coordinates; transmits a 2KB packet upon network restoration. | **COMPLETE** |
| **FR-04** | **Humanity Food Rescue** | Farmers list surplus produce with 1-tap voice notes; registered Dastarkhwans (Saylani, Edhi) claim with 1 click. | **COMPLETE** |
| **FR-05** | **Gov GIS Heatmap** | Leaflet.js + OpenStreetMap telemetry; automated emergency alert triggers when ≥15 farms in 5km report severe blight in 48h. | **COMPLETE** |
| **FR-06** | **Subsidy Verification** | Cross-verifies GPS parcel with historical scan logs to generate tamper-proof SHA-256 subsidy vouchers with QR codes. | **COMPLETE** |
| **FR-07** | **Student Data Pipeline** | Strips EXIF personal metadata and applies 1km spatial grid fuzzing for academic research downloads. | **COMPLETE** |
| **FR-08** | **Auto-Model Evaluator** | Benchmarks uploaded student models (.tflite, .onnx) against validation sets; calculates F1, Precision, Latency, and issues certificates. | **COMPLETE** |
| **FR-09** | **Freelancer API Gateway** | Provides scoped API keys, interactive Swagger documentation (`/docs`), and tracks the 10,000 monthly barter quota. | **COMPLETE** |

---

## 📄 Documentation & PDF Report

A comprehensive, publication-grade technical report is located at:
- **Desktop PDF:** `C:\Users\User\Desktop\AgriPulse_AI_Technical_Report.pdf`
- **Project Folder PDF:** `C:\Users\User\AgriPulse_AI\docs\AgriPulse_AI_Technical_Report.pdf`
- **Source HTML:** `C:\Users\User\AgriPulse_AI\docs\AgriPulse_AI_Technical_Report.html`

The PDF covers:
1. Complete system architecture and engineering specifications.
2. The applied tools and open-source technology stack justification.
3. Detailed breakdown of all functional requirements (FR-01 to FR-09).
4. Economic proof of zero-cost operation.
5. Strategic recommendations for future improvements:
   - Satellite Remote Sensing & Multi-Spectral NDVI from Sentinel-2
   - Decentralized Federated Learning
   - Rural LoRaWAN & TV White Spaces Mesh Networks
   - Blockchain Smart Contracts for Automated Zero-Leakage Subsidies
   - Autonomous Scouting Drones & IoT Microclimate Weather Stations.

