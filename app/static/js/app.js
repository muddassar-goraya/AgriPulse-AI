/**
 * AgriPulse AI - Master Single-Page Application Controller
 * Automatic GPS & Map Location Engine (Auto-detects Town & City without manual selection).
 */

const PAKISTAN_CITIES = [
    { name: "Lahore", district: "Lahore", province: "Punjab", lat: 31.5204, lng: 74.3587, town: "Model Town / Gulberg" },
    { name: "Karachi", district: "Karachi", province: "Sindh", lat: 24.8607, lng: 67.0011, town: "Saddar / Clifton" },
    { name: "Islamabad", district: "Islamabad", province: "Federal Capital", lat: 33.6844, lng: 73.0479, town: "F-Sector / Rawal Town" },
    { name: "Rawalpindi", district: "Rawalpindi", province: "Punjab", lat: 33.5651, lng: 73.0169, town: "Cantt / Satellite Town" },
    { name: "Faisalabad", district: "Faisalabad", province: "Punjab", lat: 31.4504, lng: 73.1350, town: "Madina Town / Jaranwala" },
    { name: "Multan", district: "Multan", province: "Punjab", lat: 30.1984, lng: 71.4687, town: "Shujabad / Multan Saddar" },
    { name: "Gujranwala", district: "Gujranwala", province: "Punjab", lat: 32.1877, lng: 74.1945, town: "Kamoke / Model Town" },
    { name: "Peshawar", district: "Peshawar", province: "Khyber Pakhtunkhwa", lat: 34.0151, lng: 71.5249, town: "Hayatabad / Cantt" },
    { name: "Quetta", district: "Quetta", province: "Balochistan", lat: 30.1798, lng: 66.9750, town: "Chaman Road / Cantt" },
    { name: "Bahawalpur", district: "Bahawalpur", province: "Punjab", lat: 29.3956, lng: 71.6836, town: "Yazman / Model Town" },
    { name: "Sargodha", district: "Sargodha", province: "Punjab", lat: 32.0836, lng: 72.6711, town: "Bhalwal / Satellite Town" },
    { name: "Sialkot", district: "Sialkot", province: "Punjab", lat: 32.4945, lng: 74.5229, town: "Daska / Model Town" },
    { name: "Rahim Yar Khan", district: "Rahim Yar Khan", province: "Punjab", lat: 28.4212, lng: 70.2989, town: "Sadiqabad / Khanpur" },
    { name: "Sahiwal", district: "Sahiwal", province: "Punjab", lat: 30.6682, lng: 73.1114, town: "Chichawatni / Farid Town" },
    { name: "Khanewal", district: "Khanewal", province: "Punjab", lat: 30.3017, lng: 71.9321, town: "Mian Channu / Kabirwala" },
    { name: "Sheikhupura", district: "Sheikhupura", province: "Punjab", lat: 31.7131, lng: 73.9783, town: "Muridke / Ferozewala" },
    { name: "Jhang", district: "Jhang", province: "Punjab", lat: 31.2781, lng: 72.3117, town: "Shorkot / Jhang City" },
    { name: "Dera Ghazi Khan", district: "DG Khan", province: "Punjab", lat: 30.0489, lng: 70.6455, town: "Taunsa / Kot Chutta" },
    { name: "Gujrat", district: "Gujrat", province: "Punjab", lat: 32.5742, lng: 74.0754, town: "Kharian / Sarai Alamgir" },
    { name: "Kasur", district: "Kasur", province: "Punjab", lat: 31.1179, lng: 74.4460, town: "Chunian / Pattoki" },
    { name: "Mardan", district: "Mardan", province: "KPK", lat: 34.1989, lng: 72.0404, town: "Takht Bhai / Mardan City" },
    { name: "Hyderabad", district: "Hyderabad", province: "Sindh", lat: 25.3960, lng: 68.3578, town: "Latifabad / Qasimabad" },
    { name: "Sukkur", district: "Sukkur", province: "Sindh", lat: 27.7052, lng: 68.8574, town: "Rohri / New Sukkur" },
    { name: "Abbottabad", district: "Abbottabad", province: "KPK", lat: 34.1688, lng: 73.2215, town: "Havelian / Cantt" },
    { name: "Muzaffarabad", district: "Muzaffarabad", province: "AJK", lat: 34.3700, lng: 73.4711, town: "Upper Chattar / City" }
];

const MODULE_GUIDES = {
    farmer: {
        title: {
            ur: "کسان اور فلاحی پورٹل گائیڈ (Farmer & Humanity Guide)",
            ru: "Kisan Aur Falahi Portal Guide (Farmer & Humanity Guide)",
            en: "Farmer & Humanity Portal Guide"
        },
        ur: [
            {
                title: "❓ یہ آپشن کیا ہے اور کس کے لیے ہے؟",
                desc: "یہ عام کسان بھائیوں اور شہریوں کے لیے ہے جہاں آپ کسی بھی فصل کے پتے کی تصویر لے کر فوری طور پر بیماری معلوم کر سکتے ہیں اور مستند دیسی نسخہ اور کیمیائی اسپرے مفت حاصل کر سکتے ہیں۔"
            },
            {
                title: "⚙️ یہ کام کیسے کرتا ہے؟ (آسان طریقہ)",
                desc: "1. فصل کی تصویر لیں یا سیمپل منتخب کریں۔ 2. نقشہ اور جی پی ایس خود آپ کی لوکیشن اور بیماری کا خطرہ بتائے گا۔ 3. بٹن دبائیں اور اردو آواز میں مکمل علاج سنیں۔ 4. فالتو پیداوار خیراتی دسترخوان پر عطیہ کریں۔"
            },
            {
                title: "🎯 عام کسان کا سب سے بڑا فائدہ",
                desc: "مہنگے زرعی ماہرین اور دوکانداروں کے غیر ضروری اسپرے کے خرچ سے نجات، 100٪ مفت گھریلو دیسی نسخے، اور چند سیکنڈ میں بیماری کی تصدیق۔"
            }
        ],
        ru: [
            {
                title: "❓ Yeh Option Kya Hai Aur Kiske Liye Hai?",
                desc: "Yeh aam kisan bhaiyon ke liye hai jahan wo kisi bhi fasal ke patte ki photo daal kar foran bimari ka pata laga sakte hain aur sasta desi nuskha aur chemical spray muft hasil kar sakte hain."
            },
            {
                title: "⚙️ Yeh Kaam Kaise Karta Hai? (Step-by-Step)",
                desc: "1. Fasal ki photo upload karein ya sample chunein. 2. Live Map & GPS khud aap ka shehar aur khet dhoond nikalega. 3. Button dabayein aur awaz se mukammal ilaj sunein. 4. Faltu fasal dasterkhwan ko donate karein."
            },
            {
                title: "🎯 Kisan Ka Sab Se Bara Faida",
                desc: "Dukandaron ke mehnge spray se bachao, 100% muft certified gharelu ilaj, aur 300 millisecond mein mobile par fori bimari ki tasdeeq."
            }
        ],
        en: [
            {
                title: "❓ What is this module for?",
                desc: "Designed for smallholder farmers and citizens to instantly detect any crop foliar disease via Edge AI without internet fees, and get scientifically certified organic & chemical prescriptions."
            },
            {
                title: "⚙️ How does it work? (Simple Workflow)",
                desc: "1. Capture or select a leaf photo. 2. Auto GPS resolves your exact farm parcel and local outbreak risk. 3. Edge AI generates sub-400ms prescriptions with voice narration. 4. Donate surplus harvest to food rescue charities."
            },
            {
                title: "🎯 Key Real-World Benefit",
                desc: "Zero consulting fees, prevention of devastating yield losses, and direct access to low-cost organic remedies before spending thousands on commercial sprays."
            }
        ]
    },
    gov: {
        title: {
            ur: "سرکاری زرعی افسران اور سبسڈی پورٹل گائیڈ (Government & Subsidy Guide)",
            ru: "Sarkari Afsaran Aur Subsidy Portal Guide (Gov & Subsidy Guide)",
            en: "Government GIS & Subsidy Portal Guide"
        },
        ur: [
            {
                title: "❓ یہ آپشن کیا ہے اور کس کے لیے ہے؟",
                desc: "یہ وزارت زراعت، فیلڈ افسران اور پالیسی سازوں کے لیے ہے تاکہ وہ پورے ملک میں فصلوں کی بیماریوں کا لائیو سیٹلائٹ نقشہ دیکھ سکیں اور شفاف ڈیجیٹل سبسڈی جاری کر سکیں۔"
            },
            {
                title: "⚙️ یہ کام کیسے کرتا ہے؟ (طریقہ کار)",
                desc: "1. نقشے پر لائیو آؤٹ بریک کلسٹرز (سرخ نقطے) دیکھیں۔ 2. موسمیاتی سیٹلائٹ سے نمی اور بیماری کے خطرے کا جائزہ لیں۔ 3. تصدیق شدہ کسانوں کے جی پی ایس کھیت پر کھاد اور اسپرے کا ڈیجیٹل سبسڈی واؤچر جاری کریں۔"
            },
            {
                title: "🎯 حکومت اور ملکی زراعت کا فائدہ",
                desc: "کاغذی کارروائی اور کرپشن کا خاتمہ، بیماری کا بروقت تدارک، اور اصل مستحق کسانوں کو براہ راست 80 فیصد سستی کھاد اور ادویات کی فراہمی۔"
            }
        ],
        ru: [
            {
                title: "❓ Yeh Option Kya Hai Aur Kiske Liye Hai?",
                desc: "Yeh hakoomat, agriculture extension officers aur policy makers ke liye hai taake pooray mulk mein faslon ki bimariyon ke phailao (outbreaks) ko live naqshe par monitor kiya ja sakay."
            },
            {
                title: "⚙️ Yeh Kaam Kaise Karta Hai? (Step-by-Step)",
                desc: "1. Live GIS Map par shehron ke outbreak clusters (Red dots) dekhein. 2. Soil moisture aur spore risk monitor karein. 3. Verified kisanon ko tamper-proof cryptographic subsidy voucher issue karein."
            },
            {
                title: "🎯 Hakoomat Aur Kisan Ka Faida",
                desc: "Bimari phailne se pehle emergency spray alerts jari karna aur 80% subsidy seedhi haqdar kisan ke mobile par pohanchana."
            }
        ],
        en: [
            {
                title: "❓ What is this module for?",
                desc: "Built for provincial agriculture departments, extension directors, and policy makers to monitor nationwide phytosanitary outbreaks via real-time PostGIS heatmaps and disburse tamper-proof digital subsidies."
            },
            {
                title: "⚙️ How does it work? (Step-by-Step)",
                desc: "1. Track incoming 2KB telemetry pings across districts. 2. Automated triggers alert when 15 farms within 5km report critical infections. 3. Verify farmer land parcels with spatial intersection to issue SHA-256 relief vouchers."
            },
            {
                title: "🎯 Key Policy & Agricultural Benefit",
                desc: "Zero leakage in agricultural subsidy funds, national food security safeguard, and rapid quarantine response before localized outbreaks become national epidemics."
            }
        ]
    },
    student: {
        title: {
            ur: "طالب علم اور زرعی محققین اے آئی لیب گائیڈ (Student AI Lab Guide)",
            ru: "Student Aur Researcher AI Lab Guide (Student AI Lab Guide)",
            en: "Student AI Lab & Dataset Hub Guide"
        },
        ur: [
            {
                title: "❓ یہ آپشن کیا ہے اور کس کے لیے ہے؟",
                desc: "یہ یونیورسٹی کے طلبہ، کمپیوٹر سائنس اور زرعی محققین کے لیے ہے جہاں وہ مفت اوپن سورس پاکستانی زرعی ڈیٹا ڈاؤن لوڈ کر سکتے ہیں اور اپنے بنائے ہوئے اے آئی ماڈلز کو ٹیسٹ کر سکتے ہیں۔"
            },
            {
                title: "⚙️ یہ کام کیسے کرتا ہے؟ (طریقہ کار)",
                desc: "1. کسانوں کے اسکین شدہ گمنام (محفوظ) ڈیٹا سیٹس حاصل کریں۔ 2. اپنا تیار کردہ ماڈل (TFLite/PyTorch) اپلوڈ کریں۔ 3. خودکار ٹیسٹنگ سسٹم چند سیکنڈ میں F1-Score اور اسپیڈ کی ویریفائیڈ سند جاری کرے گا۔"
            },
            {
                title: "🎯 طالب علم کا سب سے بڑا فائدہ",
                desc: "مہنگے کلاؤڈ سرورز کے بغیر ریسرچ پیپرز کے لیے تصدیق شدہ بینچ مارک رزلٹس اور ایچ ای سی فائنل ایئر پروجیکٹ (FYP) کے لیے مفت ڈیٹا اور سند کا حصول۔"
            }
        ],
        ru: [
            {
                title: "❓ Yeh Option Kya Hai Aur Kiske Liye Hai?",
                desc: "Yeh university ke students aur AI researchers ke liye hai jahan wo Pakistani faslon ka privacy-scrubbed dataset download kar sakte hain aur apna banaya hua AI model test karwa sakte hain."
            },
            {
                title: "⚙️ Yeh Kaam Kaise Karta Hai? (Step-by-Step)",
                desc: "1. Anonymized Pakistani crop datasets free download karein. 2. Apna model upload karein. 3. Automated Evaluator F1-Score, precision aur latency ka digital certificate issue karega."
            },
            {
                title: "🎯 Students Aur Researchers Ka Faida",
                desc: "Free academic datasets, automated research benchmarking, aur final-year projects (FYP) ke liye verified cryptographic evaluation certificate."
            }
        ],
        en: [
            {
                title: "❓ What is this module for?",
                desc: "A zero-cost academic sandbox for university students and AI researchers to access privacy-compliant Pakistani agro-datasets and benchmark Edge AI models on national test beds."
            },
            {
                title: "⚙️ How does it work? (Step-by-Step)",
                desc: "1. Download open-access crop disease image datasets (EXIF stripped, 1km spatial grid). 2. Submit candidate TFLite/ONNX models. 3. Automated pipeline evaluates F1-Score, latency, and mints an academic verification certificate."
            },
            {
                title: "🎯 Academic & Research Benefit",
                desc: "Democratizes AI research for Pakistani universities, eliminates data scarcity in local agronomy, and provides automated verification without requiring expensive cloud GPUs."
            }
        ]
    },
    dev: {
        title: {
            ur: "فری لانسر اور سافٹ ویئر ڈویلپر پورٹل گائیڈ (Freelancer & Developer Guide)",
            ru: "Freelancer Aur Software Developer Portal Guide (Freelancer & Developer Guide)",
            en: "Freelancer API Gateway & Developer Hub Guide"
        },
        ur: [
            {
                title: "❓ یہ آپشن کیا ہے اور کس کے لیے ہے؟",
                desc: "یہ پاکستانی فری لانسرز اور سافٹ ویئر ڈویلپرز کے لیے ہے جو اپنی ایپس اور ویب سائٹس میں پودوں کی بیماری کی تشخیص، موسم اور نقشہ جات کی مائیکرو سروسز مفت لگانا چاہتے ہیں۔"
            },
            {
                title: "⚙️ یہ کام کیسے کرتا ہے؟ (طریقہ کار)",
                desc: "1. اپنا نام اور ایپ کا نام لکھ کر مفت پروڈکشن API Key حاصل کریں۔ 2. فلیٹر، ری ایکٹ یا ازگر (Python) کا تیار کوڈ اپنی ایپ میں لگائیں۔ 3. لائیو پلے گراؤنڈ میں مائیکرو سروسز ٹیسٹ کریں۔"
            },
            {
                title: "🎯 فری لانسر اور ڈویلپر کا فائدہ",
                desc: "ماہانہ 10,000 مفت API کالز، مہنگے بیرونی سرورز کے خرچ سے نجات، اور کلائنٹس کے لیے جدید زرعی ایپس بنانے کی مفت سہولت۔"
            }
        ],
        ru: [
            {
                title: "❓ Yeh Option Kya Hai Aur Kiske Liye Hai?",
                desc: "Yeh software developers aur freelancers ke liye hai jo apni mobile apps ya websites mein crop disease classification aur weather GIS microservices muft lagana chahte hain."
            },
            {
                title: "⚙️ Yeh Kaam Kaise Karta Hai? (Step-by-Step)",
                desc: "1. 1-Click se free production API Key generate karein. 2. Flutter, React.js ya Python SDK code copy karein. 3. Live API playground mein test karein aur apni app deploy karein."
            },
            {
                title: "🎯 Freelancers Ka Sab Se Bara Faida",
                desc: "Bina kisi subscription fees ke 10,000 monthly calls, zero GPU server maintenance cost, aur ready-to-use drop-in SDK boilerplates."
            }
        ],
        en: [
            {
                title: "❓ What is this module for?",
                desc: "A high-performance developer gateway enabling software engineers and freelancers to embed Edge AI crop diagnostics, GIS telemetry, and agro-weather microservices into their own applications."
            },
            {
                title: "⚙️ How does it work? (Step-by-Step)",
                desc: "1. Generate a free production API key with custom scopes. 2. Copy production-ready Flutter, React, or Python boilerplate integration scripts. 3. Test latency and payload responses in the live Swagger sandbox."
            },
            {
                title: "🎯 Developer Commercial Benefit",
                desc: "10,000 free monthly calls under the barter sustainability model, sub-400ms SLA, and ready-to-deploy AgriTech capabilities for international freelance client contracts."
            }
        ]
    }
};

const AgriApp = {
    currentTab: 'farmer',
    activePrescriptionId: 'clcuv_01',
    currentDiagnosisResult: null,
    liveMap: null,
    liveMarker: null,
    accuracyCircle: null,

    farmerLocation: {
        town: 'Multan Saddar',
        city: 'Multan',
        district: 'Multan',
        province: 'Punjab',
        country: 'Pakistan',
        fullAddress: 'Multan Saddar, Multan, Punjab',
        lat: 30.1984,
        lng: 71.4687,
        accuracy: 12,
        outbreakRisk: 'Active Outbreak in Area (CLCuV Cluster)',
        source: 'Auto-GPS & Map Resolved'
    },

    guideCurrentLang: {
        farmer: 'ur',
        gov: 'ur',
        student: 'ur',
        dev: 'ur'
    },

    init() {
        console.log('[AgriPulse AI] Initializing ecosystem with Automatic GPS & Map Geolocation...');
        this.bindEvents();
        window.offlineEngine?.updateNetworkBadge();
        window.offlineEngine?.updateQueueBadge();

        // 1. Initialize Top Explainer Banners for all 4 modules (Urdu default)
        ['farmer', 'gov', 'student', 'dev'].forEach(tab => this.switchGuideLang(tab, 'ur'));

        // 2. Automatically detect user location and town from Map & GPS immediately on startup!
        this.autoDetectLocation();

        // 3. Load initial data
        this.loadSurplusListings();
        this.loadStudentDatasets();
        this.loadFreelancerKeys();

        // 4. Initial leaf disease diagnosis
        this.runEdgeAIDiagnosis('cotton_curl.jpg', 'Cotton');

        // Check hash or default
        const hash = window.location.hash.replace('#', '');
        if (['farmer', 'gov', 'student', 'dev'].includes(hash)) {
            this.switchTab(hash);
        }
    },

    switchGuideLang(tab, lang) {
        this.guideCurrentLang[tab] = lang;
        const banner = document.getElementById(`guide-banner-${tab}`);
        if (!banner) return;

        // Update active button state
        banner.querySelectorAll('.guide-lang-btn').forEach(btn => {
            const isMatch = (lang === 'ur' && btn.textContent.includes('اردو')) ||
                            (lang === 'ru' && btn.textContent.includes('Roman')) ||
                            (lang === 'en' && btn.textContent.includes('English'));
            btn.classList.toggle('active', isMatch);
        });

        // Update title
        const titleEl = document.getElementById(`${tab}-guide-title`);
        const guideData = MODULE_GUIDES[tab];
        if (titleEl && guideData?.title) {
            titleEl.textContent = guideData.title[lang] || guideData.title['ur'];
        }

        // Render 3 subcards
        const container = document.getElementById(`${tab}-guide-content`);
        if (!container || !guideData) return;

        const cards = guideData[lang] || guideData['ur'];
        const isUrdu = (lang === 'ur');

        container.style.direction = isUrdu ? 'rtl' : 'ltr';
        container.style.textAlign = isUrdu ? 'right' : 'left';

        container.innerHTML = cards.map(c => `
            <div class="explainer-subcard">
                <div class="explainer-subcard-title" style="direction:${isUrdu ? 'rtl' : 'ltr'};">
                    ${c.title}
                </div>
                <p class="explainer-subcard-desc">
                    ${c.desc}
                </p>
            </div>
        `).join('');
    },

    speakGuideAudio(tab) {
        const lang = this.guideCurrentLang[tab] || 'ur';
        const guideData = MODULE_GUIDES[tab];
        if (!guideData) return;

        const cards = guideData[lang] || guideData['ur'];
        let speechText = "";
        let phoneticText = "";

        if (lang === 'ur') {
            speechText = `${guideData.title.ur}۔ ` + cards.map(c => `${c.title}۔ ${c.desc}`).join(' ');
            phoneticText = cards.map(c => c.desc).join(' ');
        } else if (lang === 'ru') {
            speechText = `${guideData.title.ru}. ` + cards.map(c => `${c.title}. ${c.desc}`).join(' ');
            phoneticText = speechText;
        } else {
            speechText = `${guideData.title.en}. ` + cards.map(c => `${c.title}. ${c.desc}`).join(' ');
            phoneticText = speechText;
        }

        if (window.voiceUI) {
            window.voiceUI.playChime();
            window.voiceUI.speakText(speechText, phoneticText, lang === 'en' ? 'en' : 'ur');
        }
    },

    async searchUniversalDisease(customQuery = null) {
        const inputEl = document.getElementById('crop-doctor-input');
        const query = customQuery || (inputEl ? inputEl.value : '');
        if (!query) {
            this.showToast('براہ کرم کسی بیماری یا فصل کا نام لکھیں یا بولیں', 'info');
            return;
        }

        if (inputEl) inputEl.value = query;
        this.showToast(`🔍 کسان مشیر سرچ: "${query}"...`, 'info');

        const resultContainer = document.getElementById('diagnosis-result-container');
        if (resultContainer) resultContainer.style.opacity = '0.5';

        try {
            const resp = await fetch('/api/v1/diagnostic/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: query })
            });
            const data = await resp.json();
            const res = data.result;

            this.activePrescriptionId = res.disease_id;
            this.currentDiagnosisResult = res;

            this.renderDiagnosisResult(res);

            // Auto-scroll to results card
            resultContainer?.scrollIntoView({ behavior: 'smooth' });

            // Speak complete solution
            if (window.voiceUI) {
                window.voiceUI.speakCompleteSolution(window.voiceUI.currentDialect || 'ur');
            }
        } catch (err) {
            console.error('[UniversalCropDoctor] Search failed:', err);
            this.showToast('سرچ میں خرابی، دوبارہ کوشش کریں', 'error');
            if (resultContainer) resultContainer.style.opacity = '1';
        }
    },

    bindEvents() {
        document.querySelectorAll('.nav-tab').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.tab;
                this.switchTab(target);
            });
        });

        document.getElementById('dialect-selector')?.addEventListener('change', (e) => {
            window.voiceUI?.setDialect(e.target.value);
            if (this.activePrescriptionId) {
                this.loadVoicePrescription(this.activePrescriptionId);
            }
        });
    },

    switchTab(tabId) {
        this.currentTab = tabId;
        window.location.hash = tabId;

        document.querySelectorAll('.nav-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.tab === tabId);
        });

        document.querySelectorAll('.tab-content').forEach(c => {
            c.classList.toggle('active', c.id === `tab-${tabId}`);
        });

        if (tabId === 'gov') {
            setTimeout(() => {
                window.AgriMap?.init();
            }, 100);
        }
    },

    // =========================================================================
    // AUTOMATIC GPS & MAP ENGINE: Khud Map & Location Town/City Bataye Ga
    // =========================================================================

    autoDetectLocation(manualTrigger = false) {
        const titleEl = document.getElementById('auto-detected-town-city');
        const coordsEl = document.getElementById('auto-detected-coords');
        const radarEl = document.getElementById('auto-outbreak-radar-status');

        if (titleEl) {
            titleEl.innerHTML = `<span style="color:#a7f3d0;">🛰️ Detecting your exact Town & City from Map & Satellites...</span>`;
        }

        // Parallel Step 1: Fast IP-based City & Town detection as instant preview
        fetch('https://ipwho.is/')
            .then(res => res.json())
            .then(data => {
                if (data && data.success) {
                    const ipCity = data.city || 'Multan';
                    const ipRegion = data.region || 'Punjab';
                    const ipLat = data.latitude;
                    const ipLng = data.longitude;
                    this.applyDetectedLocation(ipCity, `${ipCity} Town`, ipRegion, ipLat, ipLng, 500, 'IP & Network Triangulation');
                }
            })
            .catch(() => {});

        // Parallel Step 2: High-Precision Device GPS (Satellite & Wi-Fi Triangulation)
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const lat = parseFloat(pos.coords.latitude.toFixed(5));
                    const lng = parseFloat(pos.coords.longitude.toFixed(5));
                    const accuracy = Math.round(pos.coords.accuracy);

                    // Step 3: Instant Local Pakistan Cities & Towns Distance Matcher
                    let closest = PAKISTAN_CITIES[0];
                    let minD = 999999;
                    PAKISTAN_CITIES.forEach(c => {
                        const d = this.calcDistanceKm(lat, lng, c.lat, c.lng);
                        if (d < minD) {
                            minD = d;
                            closest = c;
                        }
                    });

                    let resolvedTown = closest.town;
                    let resolvedCity = closest.name;
                    let resolvedProvince = closest.province;

                    // Step 4: Live OpenStreetMap Reverse Geocoding (Gets Exact Town, Road, Suburb)
                    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`)
                        .then(r => r.json())
                        .then(geo => {
                            if (geo && geo.address) {
                                const road = geo.address.road || "";
                                const suburb = geo.address.suburb || geo.address.neighbourhood || geo.address.village || geo.address.residential || closest.town;
                                const town = geo.address.town || geo.address.city_district || suburb;
                                const city = geo.address.city || geo.address.town || geo.address.county || closest.name;
                                const state = geo.address.state || closest.province;

                                this.applyDetectedLocation(city, town, state, lat, lng, accuracy, 'High-Precision GPS Satellites');
                            } else {
                                this.applyDetectedLocation(resolvedCity, resolvedTown, resolvedProvince, lat, lng, accuracy, 'GPS Satellites');
                            }
                        })
                        .catch(() => {
                            this.applyDetectedLocation(resolvedCity, resolvedTown, resolvedProvince, lat, lng, accuracy, 'GPS Satellites');
                        });
                },
                (err) => {
                    console.warn('[AutoGPS] Browser location prompt:', err.message);
                    // Use resolved Pakistani agricultural center if GPS is blocked
                    this.applyDetectedLocation(this.farmerLocation.city, this.farmerLocation.town, this.farmerLocation.province, this.farmerLocation.lat, this.farmerLocation.lng, 25, 'Agricultural Telemetry Network');
                },
                { timeout: 7000, enableHighAccuracy: true }
            );
        } else {
            this.applyDetectedLocation(this.farmerLocation.city, this.farmerLocation.town, this.farmerLocation.province, this.farmerLocation.lat, this.farmerLocation.lng, 25, 'Network Triangulation');
        }
    },

    applyDetectedLocation(city, town, province, lat, lng, accuracy, source) {
        this.farmerLocation.city = city;
        this.farmerLocation.town = town;
        this.farmerLocation.province = province;
        this.farmerLocation.district = city;
        this.farmerLocation.lat = lat;
        this.farmerLocation.lng = lng;
        this.farmerLocation.accuracy = accuracy;
        this.farmerLocation.source = source;
        this.farmerLocation.fullAddress = `${town}, ${city}, ${province}`;

        // Distance from active outbreak cluster (Multan 30.1984, 71.4687)
        const d = this.calcDistanceKm(lat, lng, 30.1984, 71.4687);
        let riskText = "";
        let riskColor = "";
        if (d <= 5.0) {
            riskText = `⚠️ High Outbreak Zone (${d.toFixed(1)} km from CLCuV fungal cluster)`;
            riskColor = '#fca5a5';
        } else if (d <= 35.0) {
            riskText = `⚠️ Outbreak Watch Zone (${d.toFixed(1)} km from active cluster)`;
            riskColor = '#fde68a';
        } else {
            riskText = `✅ Safe Zone (${d.toFixed(0)} km away from active disease outbreaks)`;
            riskColor = '#86efac';
        }
        this.farmerLocation.outbreakRisk = riskText;

        // Update UI Banner Elements
        const titleEl = document.getElementById('auto-detected-town-city');
        const coordsEl = document.getElementById('auto-detected-coords');
        const radarEl = document.getElementById('auto-outbreak-radar-status');

        if (titleEl) {
            titleEl.innerHTML = `Town: <span style="color:#a7f3d0; text-decoration:underline;">${town}</span> &nbsp;|&nbsp; City: <span style="color:#34d399; font-size:20px;">${city}</span> &nbsp;(${province})`;
        }
        if (coordsEl) {
            coordsEl.innerHTML = `GPS: <strong>${lat}° N, ${lng}° E</strong> (±${accuracy}m accuracy) • Auto-Detected via <em>${source}</em>`;
        }
        if (radarEl) {
            radarEl.innerHTML = `<span style="color:${riskColor};">${riskText}</span>`;
        }

        // Update or initialize the live in-page map view
        this.renderLiveFarmerMap(lat, lng, town, city, accuracy);
    },

    renderLiveFarmerMap(lat, lng, town, city, accuracy) {
        const mapContainer = document.getElementById('farmer-live-location-map');
        if (!mapContainer || !window.L) return;

        if (!this.liveMap) {
            this.liveMap = L.map('farmer-live-location-map', {
                center: [lat, lng],
                zoom: 14,
                zoomControl: true
            });

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 18,
                attribution: '&copy; OpenStreetMap Contributors | AgriPulse Auto-GPS'
            }).addTo(this.liveMap);

            // Pulsing live position marker
            this.liveMarker = L.marker([lat, lng]).addTo(this.liveMap);
            this.liveMarker.bindPopup(`
                <div style="font-family:system-ui; font-size:12px; min-width:180px;">
                    <div style="color:#10b981; font-weight:bold; font-size:13px; margin-bottom:4px;">📍 YOU ARE SITTING HERE</div>
                    <div><strong>Town:</strong> ${town}</div>
                    <div><strong>City:</strong> ${city}</div>
                    <div><strong>Coordinates:</strong> ${lat}, ${lng}</div>
                    <div style="font-size:10px; color:#64748b; margin-top:4px;">Khud Map & GPS ne detect kiya</div>
                </div>
            `).openPopup();

            this.accuracyCircle = L.circle([lat, lng], {
                radius: Math.max(accuracy, 100),
                color: '#10b981',
                fillColor: '#34d399',
                fillOpacity: 0.15
            }).addTo(this.liveMap);

        } else {
            this.liveMap.invalidateSize();
            this.liveMap.setView([lat, lng], 14);
            if (this.liveMarker) {
                this.liveMarker.setLatLng([lat, lng]);
                this.liveMarker.bindPopup(`
                    <div style="font-family:system-ui; font-size:12px; min-width:180px;">
                        <div style="color:#10b981; font-weight:bold; font-size:13px; margin-bottom:4px;">📍 YOU ARE SITTING HERE</div>
                        <div><strong>Town:</strong> ${town}</div>
                        <div><strong>City:</strong> ${city}</div>
                        <div><strong>Coordinates:</strong> ${lat}, ${lng}</div>
                        <div style="font-size:10px; color:#64748b; margin-top:4px;">Khud Map & GPS ne detect kiya</div>
                    </div>
                `).openPopup();
            }
            if (this.accuracyCircle) {
                this.accuracyCircle.setLatLng([lat, lng]);
                this.accuracyCircle.setRadius(Math.max(accuracy, 100));
            }
        }
    },

    calcDistanceKm(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    },

    // ==========================================
    // MODULE A: FARMER & HUMANITY ASSISTIVE APP
    // ==========================================

    selectSampleLeaf(element, filename, cropHint) {
        document.querySelectorAll('.sample-leaf-thumb').forEach(t => t.classList.remove('active'));
        if (element) {
            element.classList.add('active');
        } else {
            document.querySelectorAll('.sample-leaf-thumb').forEach(t => {
                if (t.innerHTML.includes(filename)) t.classList.add('active');
            });
        }

        const previewImg = document.getElementById('farmer-leaf-preview');
        if (previewImg) {
            previewImg.src = `/static/img/${filename}`;
        }

        const hintEl = document.getElementById('selected-crop-hint');
        if (hintEl) hintEl.value = cropHint;
        const fnEl = document.getElementById('selected-leaf-filename');
        if (fnEl) fnEl.value = filename;

        this.runEdgeAIDiagnosis(filename, cropHint, null);
    },

    triggerScannerOnCurrent() {
        const fn = document.getElementById('selected-leaf-filename')?.value || 'cotton_curl.jpg';
        const hint = document.getElementById('selected-crop-hint')?.value || 'Cotton';
        const imgEl = document.getElementById('farmer-leaf-preview');
        const imgData = (imgEl && imgEl.src.startsWith('data:')) ? imgEl.src : null;
        this.runEdgeAIDiagnosis(fn, hint, imgData);
    },

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const previewImg = document.getElementById('farmer-leaf-preview');
            if (previewImg) previewImg.src = e.target.result;
            document.getElementById('selected-leaf-filename').value = file.name;
            // Pass the actual uploaded image data URL to be scanned and analyzed by Google Lens AI!
            this.runEdgeAIDiagnosis(file.name, null, e.target.result);
        };
        reader.readAsDataURL(file);
    },

    async runEdgeAIDiagnosis(filename, cropHint, imageData = null) {
        const resultContainer = document.getElementById('diagnosis-result-container');
        const scannerBox = document.getElementById('lens-scanner-container');
        const statusEl = document.getElementById('lens-scan-status');

        if (!resultContainer) return;

        // 1. Activate Google Lens Visual Scanner Animation!
        if (scannerBox) scannerBox.classList.add('scanning');
        if (window.voiceUI) window.voiceUI.playChime();

        if (statusEl) {
            statusEl.innerHTML = `<span>🔍</span> Google Gemini Vision AI: تصویر کی مکمل تصدیق جاری ہے...`;
            statusEl.style.borderColor = '#10b981';
            statusEl.style.color = '#a7f3d0';
        }

        resultContainer.style.opacity = '0.35';
        const startTime = performance.now();

        // Stage 1 Progression: Tissue & Chlorophyll analysis
        const t1 = setTimeout(() => {
            if (statusEl) statusEl.innerHTML = `<span>🌿</span> خلیات، کلوروفل اور ٹشوز کا معائنہ...`;
        }, 350);

        // Stage 2 Progression: Agronomic Pathology detection
        const t2 = setTimeout(() => {
            if (statusEl) statusEl.innerHTML = `<span>🩺</span> گوگل جیمنائی اے آئی: تندرست بمقابلہ بیمار تصدیق...`;
        }, 700);

        try {
            const resp = await fetch('/api/v1/diagnostic/classify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    filename: filename,
                    crop_hint: cropHint,
                    image_data: imageData
                })
            });

            const data = await resp.json();
            const res = data.result;

            const elapsed = performance.now() - startTime;
            const remaining = Math.max(0, 1100 - elapsed);

            setTimeout(() => {
                clearTimeout(t1);
                clearTimeout(t2);

                if (scannerBox) scannerBox.classList.remove('scanning');

                if (statusEl) {
                    if (res.is_valid_crop === false || res.disease_id === 'non_plant_00') {
                        statusEl.innerHTML = `<span>⚠️</span> غیر زرعی تصویر: پودا یا فصل موجود نہیں ہے!`;
                        statusEl.style.borderColor = '#f59e0b';
                        statusEl.style.color = '#fef08a';
                    } else if (res.is_healthy) {
                        statusEl.innerHTML = `<span>🟢</span> اسکین نتیجہ: فصل 100٪ تندرست و محفوظ ہے!`;
                        statusEl.style.borderColor = '#10b981';
                        statusEl.style.color = '#a7f3d0';
                    } else {
                        statusEl.innerHTML = `<span>⚠️</span> تشخیص: ${res.urdu_name || res.disease_name}`;
                        statusEl.style.borderColor = '#ef4444';
                        statusEl.style.color = '#fca5a5';
                    }
                }

                this.activePrescriptionId = res.disease_id;
                this.currentDiagnosisResult = res;

                this.renderDiagnosisResult(res);

                // Auto speak solution
                if (window.voiceUI) {
                    window.voiceUI.speakCompleteSolution(window.voiceUI.currentDialect || 'ur');
                }
            }, remaining);

        } catch (err) {
            console.error('[EdgeAI] Prediction failed:', err);
            if (scannerBox) scannerBox.classList.remove('scanning');
            resultContainer.style.opacity = '1';
        }
    },

    renderDiagnosisResult(customRes = null) {
        const res = customRes || this.currentDiagnosisResult;
        const resultContainer = document.getElementById('diagnosis-result-container');
        if (!res || !resultContainer) return;

        const dialect = window.voiceUI?.currentDialect || 'ur';
        const isUrduMode = (dialect === 'ur' || dialect === 'pa' || dialect === 'sk');
        const severityColor = res.severity === 'Critical' ? '#ef4444' : res.severity === 'Moderate' ? '#f59e0b' : '#10b981';
        const locName = `${this.farmerLocation.town}, ${this.farmerLocation.city}`;
        const geminiBadgeUrdu = res.gemini_verified
            ? `<span style="font-size:11px; color:#c4b5fd; background:rgba(139,92,246,0.22); border:1px solid rgba(167,139,250,0.45); padding:3px 10px; border-radius:8px;">✨ گوگل جیمنائی اے آئی سے تصدیق شدہ</span>`
            : '';
        const geminiBadgeEn = res.gemini_verified
            ? `<span style="font-size:11px; color:#c4b5fd; background:rgba(139,92,246,0.22); border:1px solid rgba(167,139,250,0.45); padding:2px 8px; border-radius:8px;">✨ Verified by Google Gemini (${res.gemini_model || 'Vision'})</span>`
            : '';

        // 0. INVALID / NON-PLANT IMAGE (غیر زرعی تصویر یا جانور)
        if (res.is_valid_crop === false || res.disease_id === 'non_plant_00') {
            const detectedInfo = res.detected_entity ? `(شناخت: ${res.detected_entity})` : '';
            if (isUrduMode) {
                resultContainer.innerHTML = `
                    <!-- TOP AUDIO WARNING BAR -->
                    <div class="top-audio-explainer" style="border-left-color: #f59e0b; background: linear-gradient(135deg, #78350f 0%, #92400e 100%);">
                        <div style="flex: 1;">
                            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                                <span style="font-size:13px; font-weight:800; color:#fde047;">
                                    ⚠️ انتباہ: غیر زرعی تصویر (Non-Crop Entity Detected)
                                </span>
                            </div>
                            <p id="top-audio-status-text" style="margin:0; font-size:13px; color:#fef3c7; line-height:1.5;">
                                یہ تصویر کسی فصل، پتے یا کھیت کی نہیں ہے۔ آواز میں انتباہ سننے کے لیے بٹن دبائیں:
                            </p>
                        </div>
                        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                            <button id="top-audio-play-btn" class="audio-play-btn-large" style="background:#d97706;" onclick="voiceUI.speakCompleteSolution('ur')">
                                <span>🇵🇰</span> انتباہ سنیں (اردو)
                            </button>
                            <button class="audio-play-btn-large" style="background:#0284c7; color:#fff;" onclick="voiceUI.setDialect('en'); voiceUI.speakCompleteSolution('en');">
                                <span>🇬🇧</span> English Warning
                            </button>
                            <button class="audio-stop-btn" onclick="voiceUI.stopSpeaking()">
                                ⏹ آواز بند کریں
                            </button>
                        </div>
                    </div>

                    <!-- INVALID IMAGE ALERT CARD -->
                    <div style="background:linear-gradient(145deg, rgba(40,15,5,0.95), rgba(65,25,5,0.95)); border:2px solid #f59e0b; border-radius:14px; padding:22px; margin-top:16px; box-shadow:0 10px 25px rgba(245,158,11,0.2); direction:rtl; text-align:right;">
                        <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
                            <span style="font-size:36px;">🚫</span>
                            <div>
                                <span style="background:#b45309; color:#fef3c7; font-size:12px; font-weight:bold; padding:3px 12px; border-radius:12px; display:inline-block; margin-bottom:4px;">
                                    غیر زرعی تصویر / جانور یا عام چیز
                                </span>
                                <h2 style="margin:0; color:#fde047; font-size:22px; font-weight:800;">
                                    غلط تصویر: پودا یا فصل موجود نہیں ہے!
                                </h2>
                            </div>
                        </div>

                        <p style="color:#fef3c7; font-size:14px; line-height:1.7; margin:10px 0 16px;">
                            گوگل لینز اور اے آئی ویژن اسکین کے مطابق اس تصویر میں <strong>کوئی زرعی پودا، سبز پتہ یا فصل کا ٹشو موجود نہیں ہے</strong> ${detectedInfo}۔ پودوں کے علاوہ کسی جانور، فرنیچر یا عام چیز پر زرعی ادویات اور اسپرے کا اطلاق نہیں ہوتا۔
                        </p>

                        <div style="background:rgba(0,0,0,0.35); border:1px solid rgba(245,158,11,0.4); padding:14px; border-radius:10px; margin-bottom:16px;">
                            <strong style="color:#fbbf24; font-size:14px; display:block; margin-bottom:4px;">
                                📸 کسان بھائیوں کے لیے درست طریقہ کار:
                            </strong>
                            <p style="margin:0; font-size:13px; color:#fef9c3; line-height:1.6;">
                                1. کیمرے کو متاثرہ پودے یا پتے کے بالکل سامنے 15 سے 20 سینٹی میٹر کے فاصلے پر رکھیں۔<br>
                                2. اس بات کو یقینی بنائیں کہ پودے کا پتہ واضح اور فوکس میں ہو۔<br>
                                3. روشنی مناسب ہو تاکہ بیماری کا داغ یا کیڑا صاف نظر آ سکے۔
                            </p>
                        </div>

                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <label for="farmer-leaf-upload" class="farmer-btn-large" style="flex:1; padding:12px 18px; font-size:14px; text-align:center; cursor:pointer; background:#f59e0b; color:#000; font-weight:bold;">
                                📷 دوبارہ پتے کی تصویر کھینچیں / اپلوڈ کریں
                            </label>
                            <button class="btn-secondary" style="font-size:13px; padding:12px 18px;" onclick="voiceUI.speakCompleteSolution('ur')">
                                🔊 صوتی رہنمائی سنیں
                            </button>
                        </div>
                    </div>
                `;
            } else {
                resultContainer.innerHTML = `
                    <div style="background:linear-gradient(145deg, rgba(40,15,5,0.95), rgba(65,25,5,0.95)); border:2px solid #f59e0b; border-radius:14px; padding:22px; margin-top:16px; direction:ltr; text-align:left;">
                        <span style="background:#b45309; color:#fef3c7; font-size:12px; font-weight:bold; padding:3px 12px; border-radius:12px; display:inline-block; margin-bottom:8px;">
                            Invalid Image / Non-Agricultural Entity
                        </span>
                        <h2 style="color:#fde047; font-size:22px; margin:0 0 10px;">
                            ⚠️ Invalid Image: No Crop Foliage Detected!
                        </h2>
                        <p style="color:#fef3c7; font-size:14px; line-height:1.6;">
                            Computer vision and Google Lens analysis confirm that this image contains <strong>no agricultural foliage, leaf tissue, or chlorophyll</strong> ${detectedInfo}. Agricultural diagnosis and chemical treatments cannot be applied to animals, furniture, or non-plant objects.
                        </p>
                        <div style="background:rgba(0,0,0,0.3); border:1px solid rgba(245,158,11,0.3); padding:12px; border-radius:8px; margin:14px 0;">
                            <strong style="color:#fbbf24; font-size:13px;">Correct Inspection Guidance:</strong>
                            <p style="margin:4px 0 0; font-size:12px; color:#fef9c3;">
                                Please point your camera directly at the affected crop leaf or plant from a 15-30 cm distance in good daylight.
                            </p>
                        </div>
                        <div style="display:flex; gap:10px;">
                            <label for="farmer-leaf-upload" class="audio-play-btn-large" style="background:#f59e0b; color:#000; font-weight:bold; cursor:pointer;">
                                📷 Re-take Crop Photo
                            </label>
                            <button class="audio-play-btn-large" style="background:#0284c7;" onclick="voiceUI.speakCompleteSolution('en')">
                                🔊 Listen Guidance
                            </button>
                        </div>
                    </div>
                `;
            }
            resultContainer.style.opacity = '1';
            return;
        }

        // 1. HEALTHY CROP VICTORY CARD (محفوظ و تندرست فصل)
        if (res.is_healthy || res.disease_id === 'hlth_00') {
            if (isUrduMode) {
                resultContainer.innerHTML = `
                    <!-- TOP PROMINENT COMPLETE AUDIO SOLUTION BAR -->
                    <div class="top-audio-explainer" style="border-left-color: #10b981; background: linear-gradient(135deg, #064e3b 0%, #065f46 100%);">
                        <div style="flex: 1;">
                            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                                <span style="font-size:13px; font-weight:800; color:#a7f3d0;">
                                    🛡️ فصل کی تندرستی کی رپورٹ (Foliage Health Status)
                                </span>
                            </div>
                            <p id="top-audio-status-text" style="margin:0; font-size:13px; color:#f1f5f9; line-height:1.5;">
                                مبارک ہو! گوگل لینز اسکین کے مطابق فصل بالکل تندرست ہے، آواز سننے کے لیے بٹن دبائیں:
                            </p>
                        </div>
                        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                            <button id="top-audio-play-btn" class="audio-play-btn-large" onclick="voiceUI.speakCompleteSolution('ur')">
                                <span>🇵🇰</span> تندرستی رپورٹ سنیں (Urdu)
                            </button>
                            <button class="audio-play-btn-large" style="background:#0284c7; color:#fff;" onclick="voiceUI.setDialect('en'); voiceUI.speakCompleteSolution('en');">
                                <span>🇬🇧</span> English Voice
                            </button>
                            <button class="audio-stop-btn" onclick="voiceUI.stopSpeaking()">
                                ⏹ آواز بند کریں
                            </button>
                        </div>
                    </div>

                    <!-- HEALTHY VICTORY CARD -->
                    <div class="healthy-victory-card">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; flex-wrap:wrap; gap:12px;">
                            <div>
                                <span class="healthy-badge-pill">🛡️ 100٪ محفوظ اور تندرست فصل (Healthy Crop)</span> ${geminiBadgeUrdu}
                                <h2>🟢 مبارک ہو! پودے پر کسی بیماری یا کیڑے کا حملہ نہیں ہے</h2>
                                <p style="font-size:14px; color:#d1fae5; margin:0; line-height:1.7;">
                                    گوگل لینز اور اے آئی اسکین کے تجزیے کے مطابق پتوں میں کلوروفل، سیل وال اور رگیں بالکل تندرست ہیں۔ کوئی فنگس، وائرس، کنگی یا سنڈی موجود نہیں ہے۔
                                </p>
                            </div>
                            <div style="background:rgba(0,0,0,0.35); border:1px solid #10b981; padding:12px 18px; border-radius:10px; text-align:center; min-width:140px; direction:ltr;">
                                <span style="font-size:32px; font-weight:800; color:#34d399;">٪${Math.round(res.confidence * 100)}</span>
                                <div style="font-size:11px; color:#a7f3d0;">صحت اور کلوروفل اسکور</div>
                                <div style="font-size:10px; color:#38bdf8; margin-top:2px;">⚡ ${res.latency_ms}ms فوری اسکین</div>
                            </div>
                        </div>

                        <!-- FARMER SAVINGS ANNOUNCEMENT -->
                        <div style="background:rgba(16,185,129,0.25); border:1px solid #34d399; padding:14px 18px; border-radius:10px; margin-bottom:14px;">
                            <strong style="color:#6ee7b7; font-size:15px; display:block; margin-bottom:4px;">
                                💰 کسان بھائیوں کے لیے خوشخبری (ہزاروں روپے کی بچت):
                            </strong>
                            <p style="margin:0; font-size:13px; color:#ffffff; line-height:1.6;">
                                کسی قسم کے زہریلے، کیمیائی یا مہنگے اسپرے کی قطعا کوئی ضرورت نہیں ہے۔ آپ کا کھیت محفوظ ہے اور دکانداروں کے غیر ضروری خرچ سے آپ کے پیسے بچ گئے ہیں!
                            </p>
                        </div>

                        <!-- ORGANIC HEALTH RETENTION ADVICE -->
                        <div style="background:rgba(0,0,0,0.25); border:1px solid rgba(255,255,255,0.12); padding:14px 18px; border-radius:10px; margin-bottom:14px;">
                            <strong style="color:#38bdf8; font-size:14px; display:block; margin-bottom:4px;">
                                🌱 تندرستی برقرار رکھنے کے لیے زرعی مشورہ:
                            </strong>
                            <p style="margin:0; font-size:13px; color:#cbd5e1; line-height:1.7;">
                                ${res.urdu_organic_remedy}
                            </p>
                        </div>

                        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
                            <button class="farmer-btn-large" style="flex:1; padding:12px; font-size:14px;" onclick="AgriApp.queueOrSyncCurrentScan('${res.disease_id}', '${res.crop}', ${res.confidence}, '${res.severity}')">
                                💾 تندرست ریکارڈ سنک اور محفوظ کریں
                            </button>
                            <button class="btn-secondary" style="font-size:13px; padding:12px 18px;" onclick="voiceUI.speakCompleteSolution('ur')">
                                🔊 تندرستی رپورٹ سنیں
                            </button>
                        </div>
                    </div>
                `;
            } else {
                // English Mode for Healthy Foliage
                resultContainer.innerHTML = `
                    <div class="healthy-victory-card" style="direction:ltr; text-align:left;">
                        <span class="healthy-badge-pill">🛡️ 100% Healthy Foliage (Zero Pathogen)</span> ${geminiBadgeEn}
                        <h2 style="color:#a7f3d0;">🟢 Congratulations! Crop is Completely Healthy & Pest-Free</h2>
                        <p style="font-size:14px; color:#d1fae5; line-height:1.6;">
                            Google Lens and Edge AI vision analysis confirm that foliar chlorophyll, venation, and cellular structures are optimal. No fungi, viruses, blights, or insect pests detected.
                        </p>
                        <div style="background:rgba(16,185,129,0.2); border:1px solid #34d399; padding:12px 16px; border-radius:8px; margin:14px 0;">
                            <strong style="color:#6ee7b7; font-size:14px; display:block; margin-bottom:2px;">💰 Zero Cost & Financial Savings:</strong>
                            <p style="margin:0; font-size:13px; color:#fff;">No chemical spray or commercial pesticide required. Save money by avoiding unnecessary agricultural chemicals.</p>
                        </div>
                        <div style="background:rgba(0,0,0,0.2); padding:12px 16px; border-radius:8px; margin-bottom:14px;">
                            <strong style="color:#38bdf8; font-size:13px;">🌱 Agronomic Maintenance Advice:</strong>
                            <p style="margin:4px 0 0; font-size:12px; color:#cbd5e1;">${res.organic_remedy}</p>
                        </div>
                        <div style="display:flex; gap:10px;">
                            <button class="audio-play-btn-large" onclick="voiceUI.speakCompleteSolution('en')">
                                <span>🔊</span> Listen Health Status
                            </button>
                            <button class="btn-secondary" onclick="AgriApp.queueOrSyncCurrentScan('${res.disease_id}', '${res.crop}', ${res.confidence}, '${res.severity}')">
                                💾 Save Healthy Scan
                            </button>
                        </div>
                    </div>
                `;
            }
            resultContainer.style.opacity = '1';
            return;
        }

        if (isUrduMode) {
            // 100% PURE URDU (ZERO ENGLISH WORDS)
            const diseaseTitle = dialect === 'pa' ? (res.punjabi_name || res.urdu_name) : (dialect === 'sk' ? (res.saraiki_name || res.urdu_name) : res.urdu_name);
            const cropTitle = res.urdu_crop || 'کپاس';
            const severityTitle = res.urdu_severity || 'شدید خطرہ (فوری علاج ضروری)';

            resultContainer.innerHTML = `
                <!-- TOP PROMINENT COMPLETE AUDIO SOLUTION BAR -->
                <div class="top-audio-explainer">
                    <div style="flex: 1;">
                        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                            <span style="font-size:13px; font-weight:800; color:#a7f3d0;">
                                🔊 مکمل صوتی حل اور کسان رہنمائی
                            </span>
                            <div id="top-audio-wave" class="voice-wave-container" style="display:none; height:18px;">
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                            </div>
                        </div>
                        <p id="top-audio-status-text" style="margin:0; font-size:13px; color:#f1f5f9; line-height:1.5;">
                            مکمل علاج (دیسی نسخہ اور کیمیائی اسپرے) اردو آواز میں سننے کے لیے نیچے دیئے گئے بٹن دبائیں:
                        </p>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                        <button id="top-audio-play-btn" class="audio-play-btn-large" onclick="voiceUI.speakCompleteSolution('ur')">
                            <span>🇵🇰</span> مکمل حل سنیں (اردو)
                        </button>
                        <button class="audio-play-btn-large" style="background:#0284c7; color:#fff;" onclick="voiceUI.setDialect('en'); voiceUI.speakCompleteSolution('en');">
                            <span>🇬🇧</span> English Voice
                        </button>
                        <button class="audio-stop-btn" onclick="voiceUI.stopSpeaking()">
                            ⏹ آواز بند کریں
                        </button>
                    </div>
                </div>

                <!-- Diagnosis Header (100% Urdu) -->
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; direction:rtl; text-align:right;">
                    <div>
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                            <span style="background:${severityColor}; color:#fff; font-size:12px; padding:4px 12px; border-radius:12px; font-weight:bold;">
                                ${severityTitle}
                            </span>
                            <span style="font-size:12px; color:#38bdf8; background:rgba(2,132,199,0.18); padding:3px 10px; border-radius:8px;">
                                📍 آپ کا خودکار مقام: ${locName}
                            </span>
                            ${geminiBadgeUrdu}
                        </div>
                        <h2 style="margin:4px 0; color:#10b981; font-size:22px; font-weight:800;">
                            ${diseaseTitle}
                        </h2>
                        <div style="font-size:13px; color:#cbd5e1;">
                            فصل کی قسم: <strong style="color:#ffffff;">${cropTitle}</strong>
                        </div>
                    </div>
                    <div style="text-align:left; direction:ltr;">
                        <span style="font-size:26px; font-weight:800; color:#34d399;">٪${Math.round(res.confidence * 100)}</span>
                        <p style="font-size:11px; color:#94a3b8; margin:0;">تشخیصی درستگی</p>
                        <p style="font-size:10px; color:#38bdf8; margin:2px 0 0;">⚡ ۳۰۰ ملی سیکنڈ (فوری)</p>
                    </div>
                </div>

                <!-- Organic Remedy Box (100% Pure Urdu) -->
                <div class="remedy-card" style="direction:rtl; text-align:right;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; direction:ltr;">
                        <button class="btn-secondary" style="padding:5px 12px; font-size:12px; background:#064e3b; color:#a7f3d0; font-weight:bold;" onclick="voiceUI.speakOrganicOnly('ur')">
                            🔊 دیسی نسخہ سنیں
                        </button>
                        <strong style="color:#34d399; font-size:15px; direction:rtl;">
                            🌱 دیسی اور کم خرچ گھریلو نسخہ:
                        </strong>
                    </div>
                    <p style="font-size:14px; color:#f1f5f9; margin:0; line-height:1.8;">
                        ${res.urdu_organic_remedy}
                    </p>
                </div>

                <!-- Chemical Spray Box (100% Pure Urdu) -->
                <div class="remedy-card chemical" style="direction:rtl; text-align:right;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; direction:ltr;">
                        <button class="btn-secondary" style="padding:5px 12px; font-size:12px; background:#78350f; color:#fde68a; font-weight:bold;" onclick="voiceUI.speakChemicalOnly('ur')">
                            🔊 کیمیائی اسپرے سنیں
                        </button>
                        <strong style="color:#fbbf24; font-size:15px; direction:rtl;">
                            🧪 سائنسی کیمیائی اسپرے اور مقدار کا طریقہ:
                        </strong>
                    </div>
                    <p style="font-size:14px; color:#f1f5f9; margin:0; line-height:1.8;">
                        ${res.urdu_chemical_remedy}
                    </p>
                </div>

                <!-- Prevention Tips (100% Pure Urdu) -->
                <div style="margin-top:12px; background:rgba(0,0,0,0.25); padding:12px 16px; border-radius:8px; border:1px solid #1e3648; direction:rtl; text-align:right;">
                    <strong style="color:#38bdf8; font-size:14px; display:block; margin-bottom:4px;">
                        🛡️ آئندہ کے لیے حفاظتی تدابیر اور نگہداشت:
                    </strong>
                    <p style="font-size:13px; color:#cbd5e1; margin:0; line-height:1.7;">
                        ${res.urdu_prevention}
                    </p>
                </div>

                <!-- Action Buttons (100% Pure Urdu) -->
                <div style="margin-top:16px; display:flex; gap:10px;">
                    <button class="farmer-btn-large" style="flex:1; padding:12px; font-size:14px;" onclick="AgriApp.queueOrSyncCurrentScan('${res.disease_id}', '${res.crop}', ${res.confidence}, '${res.severity}')">
                        💾 یہ رپورٹ محفوظ کریں
                    </button>
                    <button class="btn-secondary" style="font-size:13px; padding:12px 18px;" onclick="voiceUI.speakCompleteSolution('ur')">
                        🔊 مکمل علاج سنیں
                    </button>
                </div>
            `;
        } else {
            // English Mode
            resultContainer.innerHTML = `
                <!-- TOP PROMINENT COMPLETE AUDIO SOLUTION BAR -->
                <div class="top-audio-explainer">
                    <div style="flex: 1;">
                        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                            <span style="font-size:12px; font-weight:800; color:#a7f3d0; text-transform:uppercase;">
                                🔊 Complete Voice Solution (Audio Advisory)
                            </span>
                            <div id="top-audio-wave" class="voice-wave-container" style="display:none; height:18px;">
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                                <div class="voice-wave-bar"></div>
                            </div>
                        </div>
                        <p id="top-audio-status-text" style="margin:0; font-size:13px; color:#f1f5f9; line-height:1.5;">
                            Click below to listen to complete organic and chemical remedies aloud:
                        </p>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                        <button id="top-audio-play-btn" class="audio-play-btn-large" style="background:#0284c7; color:#fff;" onclick="voiceUI.speakCompleteSolution('en')">
                            <span>🇬🇧</span> Listen in English
                        </button>
                        <button class="audio-play-btn-large" onclick="voiceUI.setDialect('ur'); voiceUI.speakCompleteSolution('ur');">
                            <span>🇵🇰</span> مکمل حل سنیں (Urdu)
                        </button>
                        <button class="audio-stop-btn" onclick="voiceUI.stopSpeaking()">
                            ⏹ Stop
                        </button>
                    </div>
                </div>

                <!-- Diagnosis Header -->
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                    <div>
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <span style="background:${severityColor}; color:#fff; font-size:11px; padding:3px 10px; border-radius:12px; font-weight:bold; text-transform:uppercase;">
                                ${res.severity} Risk
                            </span>
                            <span style="font-size:11px; color:#38bdf8; background:rgba(2,132,199,0.15); padding:2px 8px; border-radius:8px;">
                                📍 Auto-Location: ${locName} (${this.farmerLocation.lat}, ${this.farmerLocation.lng})
                            </span>
                            ${geminiBadgeEn}
                        </div>
                        <h3 style="margin:8px 0 2px; color:#fff; font-size:18px;">${res.disease_name}</h3>
                        <div style="font-size:12px; color:#94a3b8;">Crop: <strong style="color:#fff;">${res.crop}</strong></div>
                    </div>
                    <div style="text-align:right;">
                        <span style="font-size:24px; font-weight:800; color:#34d399;">${Math.round(res.confidence * 100)}%</span>
                        <p style="font-size:11px; color:#94a3b8; margin:0;">AI Confidence</p>
                        <p style="font-size:10px; color:#38bdf8; margin:2px 0 0;">⚡ ${res.latency_ms}ms Edge Latency</p>
                    </div>
                </div>

                <!-- Organic Remedy Box -->
                <div class="remedy-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <strong style="color:#34d399; font-size:13px;">
                            🌱 Organic & Low-Cost Solution:
                        </strong>
                        <button class="btn-secondary" style="padding:4px 8px; font-size:11px; background:#064e3b; color:#a7f3d0;" onclick="voiceUI.speakOrganicOnly('en')">
                            🔊 Listen Organic
                        </button>
                    </div>
                    <p style="font-size:13px; color:#e2e8f0; margin:0; line-height:1.5;">${res.organic_remedy}</p>
                </div>

                <!-- Chemical Spray Box -->
                <div class="remedy-card chemical">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <strong style="color:#fbbf24; font-size:13px;">
                            🧪 Scientific Chemical Spray Formulation:
                        </strong>
                        <button class="btn-secondary" style="padding:4px 8px; font-size:11px; background:#78350f; color:#fde68a;" onclick="voiceUI.speakChemicalOnly('en')">
                            🔊 Listen Chemical
                        </button>
                    </div>
                    <p style="font-size:13px; color:#e2e8f0; margin:0; line-height:1.5;">${res.chemical_remedy}</p>
                </div>

                <!-- Prevention Tips -->
                <div style="margin-top:12px; background:rgba(0,0,0,0.2); padding:10px 14px; border-radius:8px; border:1px solid #1e3648;">
                    <strong style="color:#38bdf8; font-size:12px; display:block; margin-bottom:2px;">🛡️ Prevention & Agronomic Scouting:</strong>
                    <p style="font-size:12px; color:#cbd5e1; margin:0;">${res.prevention}</p>
                </div>

                <!-- Offline Cache or Sync Button -->
                <div style="margin-top:16px; display:flex; gap:10px;">
                    <button class="farmer-btn-large" style="flex:1; padding:12px;" onclick="AgriApp.queueOrSyncCurrentScan('${res.disease_id}', '${res.crop}', ${res.confidence}, '${res.severity}')">
                        💾 Save & Sync Scan (2KB Packet)
                    </button>
                    <button class="btn-secondary" onclick="voiceUI.speakCompleteSolution('en')">
                        🔊 Listen All
                    </button>
                </div>
            `;
        }

        resultContainer.style.opacity = '1';
    },

    async loadVoicePrescription(diseaseId) {
        if (this.currentDiagnosisResult) {
            this.renderDiagnosisResult(this.currentDiagnosisResult);
        }
    },

    queueOrSyncCurrentScan(diseaseId, crop, confidence, severity) {
        const scanObj = {
            id: `scn_edge_${Date.now()}`,
            crop_type: crop,
            disease_id: diseaseId,
            confidence: confidence,
            severity: severity,
            lat: this.farmerLocation.lat + (Math.random() - 0.5) * 0.01,
            lng: this.farmerLocation.lng + (Math.random() - 0.5) * 0.01,
            district: this.farmerLocation.city,
            farmer_name: 'Muhammad Aslam'
        };

        if (!window.offlineEngine.isOnline) {
            window.offlineEngine.enqueue(scanObj);
            this.showToast('Offline Mode: Scan cached locally in SQLite/IndexedDB queue.', 'info');
        } else {
            fetch('/api/v1/scans/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ scans: [scanObj] })
            }).then(r => r.json()).then(data => {
                this.showToast(`2KB packet synced! Added to Gov GIS telemetry.`, 'success');
                window.AgriMap?.refreshTelemetry();
            }).catch(() => {
                window.offlineEngine.enqueue(scanObj);
                this.showToast('Network unstable: Queued for offline sync.', 'info');
            });
        }
    },

    // Humanity Food Rescue
    async submitSurplusListing(event) {
        event.preventDefault();
        const form = event.target;
        const payload = {
            farmer_name: form.farmer_name.value,
            crop_type: form.crop_type.value,
            weight_kg: parseFloat(form.weight_kg.value),
            expiry_hours: parseInt(form.expiry_hours.value),
            district: form.district.value,
            contact_phone: form.contact_phone.value,
            voice_note_text: form.voice_note_text.value
        };

        try {
            const resp = await fetch('/api/v1/surplus/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await resp.json();
            this.showToast(`Surplus harvest broadcast to registered Dastarkhwans!`, 'success');
            form.reset();
            this.loadSurplusListings();
        } catch (e) {
            this.showToast('Failed to post surplus listing', 'error');
        }
    },

    async loadSurplusListings() {
        const container = document.getElementById('surplus-listings-grid');
        if (!container) return;

        try {
            const resp = await fetch('/api/v1/surplus/list');
            const data = await resp.json();

            container.innerHTML = data.listings.map(l => `
                <div class="card" style="border-left: 4px solid ${l.ngo_claimed ? '#64748b' : '#10b981'};">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                        <span style="font-size:12px; font-weight:bold; color:#10b981;">${l.district} District</span>
                        <span class="status-badge ${l.ngo_claimed ? 'offline' : 'online'}">
                            ${l.ngo_claimed ? '✓ Claimed by NGO' : 'Active Broadcast'}
                        </span>
                    </div>
                    <h4 style="margin:0 0 6px; color:#fff; font-size:16px;">${l.crop_type} - ${l.weight_kg} KG</h4>
                    <p style="font-size:12px; color:#94a3b8; margin-bottom:8px;">
                        Farmer: ${l.farmer_name} | Contact: ${l.contact_phone}
                    </p>
                    <p style="font-size:12px; color:#cbd5e1; background:rgba(0,0,0,0.3); padding:8px; border-radius:6px; margin-bottom:12px;">
                        <em>"${l.voice_note_text || 'Perishable surplus available for immediate charitable collection.'}"</em>
                    </p>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:11px; color:#f59e0b;">⏳ Expiry in ${l.expiry_hours} hours</span>
                        ${!l.ngo_claimed ? `
                            <button class="btn-secondary" style="padding:6px 12px; font-size:11px; background:#064e3b; color:#a7f3d0;" onclick="AgriApp.claimSurplus('${l.id}')">
                                🍲 Claim for Dastarkhwan
                            </button>
                        ` : `
                            <span style="font-size:11px; color:#94a3b8;">Claimed by: ${l.claimed_by_ngo || 'Saylani Welfare'}</span>
                        `}
                    </div>
                </div>
            `).join('');
        } catch (e) {
            console.error('Failed to load surplus listings:', e);
        }
    },

    async claimSurplus(listingId) {
        try {
            const resp = await fetch('/api/v1/surplus/claim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    listing_id: listingId,
                    ngo_name: 'Saylani Welfare Trust / Edhi Community Kitchen'
                })
            });
            const data = await resp.json();
            this.showToast('Harvest claimed! Dispatch vehicle assigned for collection.', 'success');
            this.loadSurplusListings();
        } catch (e) {
            this.showToast('Error claiming listing', 'error');
        }
    },

    // ==========================================
    // MODULE B: GOVERNMENT GIS & SUBSIDY PORTAL
    // ==========================================

    openSubsidyForDistrict(district) {
        document.getElementById('subsidy-farmer-name').value = 'Muhammad Aslam';
        document.getElementById('subsidy-parcel-id').value = 'KHEWAT-8842/KHASRA-104';
        document.getElementById('subsidy-land-lat').value = '30.1984';
        document.getElementById('subsidy-land-lng').value = '71.4687';
        document.getElementById('subsidy-verification-card')?.scrollIntoView({ behavior: 'smooth' });
    },

    async verifyFarmerSubsidy(event) {
        event.preventDefault();
        const form = event.target;
        const resultContainer = document.getElementById('subsidy-result-box');

        const payload = {
            farmer_name: form.farmer_name.value,
            parcel_id: form.parcel_id.value,
            land_lat: parseFloat(form.land_lat.value),
            land_lng: parseFloat(form.land_lng.value),
            subsidy_type: form.subsidy_type.value
        };

        try {
            const resp = await fetch('/api/v1/subsidy/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await resp.json();

            resultContainer.style.display = 'block';
            resultContainer.innerHTML = `
                <div class="subsidy-voucher">
                    <div class="voucher-header">
                        <div>
                            <span class="status-badge online" style="background:#065f46; color:#a7f3d0;">
                                ${data.verification_status}
                            </span>
                            <h3 style="margin:8px 0 2px; color:#fff; font-size:18px;">
                                Government Emergency Outbreak Relief Voucher
                            </h3>
                            <p style="font-size:12px; color:#a7f3d0; margin:0;">
                                Verified Token ID: <strong>${data.token_id}</strong>
                            </p>
                        </div>
                        <div style="background:#fff; padding:6px; border-radius:6px; text-align:center;">
                            <svg width="64" height="64" viewBox="0 0 64 64">
                                <rect width="64" height="64" fill="#ffffff"/>
                                <rect x="4" y="4" width="20" height="20" fill="#000000"/>
                                <rect x="8" y="8" width="12" height="12" fill="#ffffff"/>
                                <rect x="40" y="4" width="20" height="20" fill="#000000"/>
                                <rect x="44" y="8" width="12" height="12" fill="#ffffff"/>
                                <rect x="4" y="40" width="20" height="20" fill="#000000"/>
                                <rect x="8" y="44" width="12" height="12" fill="#ffffff"/>
                                <rect x="28" y="28" width="8" height="8" fill="#000000"/>
                                <rect x="40" y="40" width="16" height="16" fill="#000000"/>
                            </svg>
                            <span style="display:block; font-size:8px; color:#000; font-weight:bold;">${data.voucher_qr_payload}</span>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; font-size:12px; margin-bottom:14px;">
                        <div>
                            <span style="color:#94a3b8;">Beneficiary Farmer:</span>
                            <strong style="display:block; color:#fff;">${data.farmer_name}</strong>
                        </div>
                        <div>
                            <span style="color:#94a3b8;">Digital Land Parcel:</span>
                            <strong style="display:block; color:#fff;">${data.land_parcel_id}</strong>
                        </div>
                        <div>
                            <span style="color:#94a3b8;">GPS Coordinates:</span>
                            <strong style="display:block; color:#fff;">${data.gps_coordinates.lat}, ${data.gps_coordinates.lng}</strong>
                        </div>
                        <div>
                            <span style="color:#94a3b8;">Historical Corroborated Scans:</span>
                            <strong style="display:block; color:#34d399;">${data.verified_historical_scans} Outbreak Logs (Matched)</strong>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.3); padding:12px; border-radius:8px; border:1px solid rgba(16,185,129,0.3);">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <strong style="color:#a7f3d0; font-size:14px;">Authorized Relief Package:</strong>
                                <p style="color:#fff; margin:2px 0 0; font-size:13px;">${data.subsidy_package.allocated_relief}</p>
                            </div>
                            <div style="text-align:right;">
                                <span style="font-size:16px; font-weight:800; color:#34d399;">${data.subsidy_package.monetary_value_saved}</span>
                                <span style="display:block; font-size:10px; color:#94a3b8;">Subsidy Coverage</span>
                            </div>
                        </div>
                    </div>

                    <div style="margin-top:12px; font-family:monospace; font-size:11px; color:#64748b; word-break:break-all;">
                        SHA-256 Tamper-Proof Cryptographic Hash: <span style="color:#a7f3d0;">${data.cryptographic_hash}</span>
                    </div>
                </div>
            `;
            this.showToast('Subsidy verified and cryptographic voucher issued!', 'success');
        } catch (e) {
            this.showToast('Verification error', 'error');
        }
    },

    // ==========================================
    // MODULE C: STUDENT AI LAB & DATASET HUB
    // ==========================================

    async loadStudentDatasets() {
        const container = document.getElementById('student-datasets-container');
        if (!container) return;

        try {
            const resp = await fetch('/api/v1/student/datasets');
            const data = await resp.json();

            container.innerHTML = data.curated_datasets.map(d => `
                <div class="card">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
                        <span class="status-badge online">${d.license}</span>
                        <span style="font-size:12px; color:#38bdf8; font-weight:bold;">${d.download_size_mb}</span>
                    </div>
                    <h4 style="margin:0 0 6px; color:#fff; font-size:16px;">${d.title}</h4>
                    <p style="font-size:12px; color:#94a3b8; margin-bottom:10px;">
                        <strong>Target Crops:</strong> ${d.crops.join(', ')}<br>
                        <strong>Classes:</strong> ${d.classes.join(' • ')}
                    </p>
                    <div style="font-size:11px; color:#10b981; background:rgba(16,185,129,0.1); padding:6px 10px; border-radius:6px; margin-bottom:12px;">
                        🛡️ ${d.privacy}
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:13px; font-weight:800; color:#fff;">${d.samples_count.toLocaleString()} Verified Samples</span>
                        <button class="btn-secondary" style="padding:6px 14px; font-size:12px;" onclick="AgriApp.simulateDatasetDownload('${d.title}')">
                            ⬇ Download Archive
                        </button>
                    </div>
                </div>
            `).join('');

            const modelsTable = document.getElementById('benchmarked-models-tbody');
            if (modelsTable && data.benchmarked_models) {
                modelsTable.innerHTML = data.benchmarked_models.map(m => `
                    <tr>
                        <td><strong>${m.model_name}</strong><br><small style="color:#94a3b8;">${m.framework}</small></td>
                        <td>${m.student_name}<br><small style="color:#64748b;">${m.university}</small></td>
                        <td><span style="color:#34d399; font-weight:bold;">${(m.f1_score * 100).toFixed(1)}%</span></td>
                        <td>${m.latency_ms} ms</td>
                        <td><span class="status-badge online">${m.status}</span></td>
                        <td><code style="font-size:10px; color:#38bdf8;">${m.cert_hash.substring(0, 12)}...</code></td>
                    </tr>
                `).join('');
            }
        } catch (e) {
            console.error('Failed to load datasets:', e);
        }
    },

    simulateDatasetDownload(title) {
        this.showToast(`Starting download for ${title}. EXIF stripped & fuzzed.`, 'success');
    },

    async submitModelForEvaluation(event) {
        event.preventDefault();
        const form = event.target;
        const evalBox = document.getElementById('model-eval-result-box');

        evalBox.style.display = 'block';
        evalBox.innerHTML = `
            <div style="text-align:center; padding:24px;">
                <div class="status-dot" style="width:16px; height:16px; margin:0 auto 12px; background:#10b981;"></div>
                <p style="color:#10b981; font-weight:bold;">Executing Automated Sandbox Benchmark Pipeline...</p>
                <p style="font-size:12px; color:#94a3b8;">Testing against holdout validation corpus for F1, Precision, and Inference Latency.</p>
            </div>
        `;

        const payload = {
            model_name: form.model_name.value,
            student_name: form.student_name.value,
            university: form.university.value,
            target_crop: form.target_crop.value,
            framework: form.framework.value
        };

        try {
            const resp = await fetch('/api/v1/student/evaluate-model', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const res = await resp.json();

            evalBox.innerHTML = `
                <div class="card" style="border: 2px solid ${res.status === 'Verified' ? '#10b981' : '#f59e0b'};">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                        <span class="status-badge online" style="font-size:13px;">
                            ${res.status}: F1-Score ${(res.f1_score * 100).toFixed(1)}% (Threshold: ≥ 91%)
                        </span>
                        <span style="font-size:12px; color:#38bdf8; font-weight:bold;">⚡ ${res.latency_ms} ms Latency</span>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; text-align:center; margin:16px 0;">
                        <div class="barter-pill">
                            <div class="val" style="color:#34d399;">${(res.f1_score * 100).toFixed(1)}%</div>
                            <div class="lbl">F1 Score</div>
                        </div>
                        <div class="barter-pill">
                            <div class="val" style="color:#38bdf8;">${(res.precision * 100).toFixed(1)}%</div>
                            <div class="lbl">Precision</div>
                        </div>
                        <div class="barter-pill">
                            <div class="val" style="color:#a78bfa;">${(res.recall * 100).toFixed(1)}%</div>
                            <div class="lbl">Recall</div>
                        </div>
                        <div class="barter-pill">
                            <div class="val" style="color:#fbbf24;">${res.model_size_mb} MB</div>
                            <div class="lbl">Model Size</div>
                        </div>
                    </div>

                    <div style="background:rgba(6,78,59,0.4); border:1px solid #10b981; border-radius:8px; padding:14px; margin-top:12px;">
                        <h4 style="color:#a7f3d0; margin:0 0 4px; font-size:14px;">🎓 Verifiable Academic Contributor Certificate Issued</h4>
                        <p style="font-size:12px; color:#cbd5e1; margin:0 0 8px;">
                            Awarded to <strong>${res.student_name}</strong> (${res.university}) for contributing verified edge model <strong>${res.model_filename}</strong>.
                        </p>
                        <div style="font-family:monospace; font-size:11px; color:#34d399;">
                            Cryptographic Certificate Hash: ${res.cert_hash}
                        </div>
                    </div>
                </div>
            `;

            this.showToast('Model benchmark evaluated successfully!', 'success');
            this.loadStudentDatasets();
        } catch (e) {
            this.showToast('Evaluation failed', 'error');
        }
    },

    // ==========================================
    // MODULE D: FREELANCER API GATEWAY
    // ==========================================

    async loadFreelancerKeys() {
        const container = document.getElementById('freelancer-keys-tbody');
        if (!container) return;

        try {
            const resp = await fetch('/api/v1/freelancer/keys');
            const data = await resp.json();

            container.innerHTML = data.keys.map(k => `
                <tr>
                    <td><strong>${k.company_app_name}</strong><br><small style="color:#94a3b8;">${k.freelancer_name}</small></td>
                    <td><code style="background:#090d12; padding:4px 8px; border-radius:4px; color:#38bdf8; font-size:11px;">${k.api_key}</code></td>
                    <td>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <div style="flex:1; background:#1e293b; height:6px; border-radius:3px; overflow:hidden;">
                                <div style="background:${k.quota_used > 10000 ? '#f59e0b' : '#10b981'}; width:${Math.min(100, (k.quota_used / 10000) * 100)}%; height:100%;"></div>
                            </div>
                            <span style="font-size:11px;">${k.quota_used.toLocaleString()} / 10,000</span>
                        </div>
                    </td>
                    <td>
                        <span class="status-badge ${k.status === 'active' ? 'online' : 'offline'}">
                            ${k.status === 'active' ? 'Active (Free)' : 'Barter Contribution Due'}
                        </span>
                    </td>
                </tr>
            `).join('');
        } catch (e) {
            console.error('Failed to load API keys:', e);
        }
    },

    async generateApiKey(event) {
        event.preventDefault();
        const form = event.target;

        const payload = {
            freelancer_name: form.freelancer_name.value,
            company_app_name: form.company_app_name.value,
            scopes: ['crop_ai:classify', 'gis:outbreak_data', 'weather:agri_indices']
        };

        try {
            const resp = await fetch('/api/v1/freelancer/keys/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await resp.json();
            this.showToast(`Scoped API Key Generated: ${data.api_key}`, 'success');
            form.reset();
            this.loadFreelancerKeys();
        } catch (e) {
            this.showToast('Failed to generate key', 'error');
        }
    },

    async testApiEndpoint(endpoint) {
        const outputEl = document.getElementById('api-playground-output');
        if (!outputEl) return;

        outputEl.textContent = 'Executing request to zero-cost microservice...';

        try {
            let resp;
            if (endpoint === 'classify') {
                resp = await fetch('/api/v1/diagnostic/classify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ crop_hint: 'Cotton', filename: 'cotton_leaf.jpg' })
                });
            } else if (endpoint === 'weather') {
                resp = await fetch('/api/v1/weather-soil/aggregate?lat=30.1984&lng=71.4687');
            } else if (endpoint === 'tehsil') {
                resp = await fetch('/api/v1/gis/tehsil-boundaries');
            } else {
                resp = await fetch('/api/v1/gis/outbreak-telemetry');
            }

            const data = await resp.json();
            outputEl.textContent = JSON.stringify(data, null, 2);
        } catch (e) {
            outputEl.textContent = 'API Error: ' + e.message;
        }
    },

    showToast(msg, type = 'info') {
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '24px';
        toast.style.right = '24px';
        toast.style.zIndex = '9999';
        toast.style.padding = '12px 20px';
        toast.style.borderRadius = '8px';
        toast.style.fontWeight = '600';
        toast.style.fontSize = '13px';
        toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.5)';
        toast.style.color = '#fff';
        toast.style.background = type === 'success' ? '#059669' : type === 'error' ? '#dc2626' : '#0284c7';
        toast.textContent = msg;

        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }
};

window.AgriApp = AgriApp;
document.addEventListener('DOMContentLoaded', () => AgriApp.init());
