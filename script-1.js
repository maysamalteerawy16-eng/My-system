// --- 1. إعدادات اللغة والترجمة ---
let currentLang = 'ar'; // اللغة الافتراضية

const translations = {
    ar: {
        appTitle: "نَفَس",
        appSubtitle: "الذكاء الاصطناعي من أجل طمأنينتك",
        introBrief: "نَفَس هو نظام ذكي يعتمد على الذكاء الاصطناعي لتقييم صحة الرئة بشكل أولي من خلال تحليل الأعراض والعوامل الصحية للمستخدم. يهدف إلى تقديم مؤشرات مبدئية وتوصيات مخصصة تساعد المستخدم على اتخاذ قرار مناسب بشأن مراجعة الطبيب.",
        startBtn: "ابدأ التقييم الآن",
        btnNext: "التالي",
        btnAnalyze: "تحليل النتيجة ➔",
        btnBack: "الخلف",
        btnYes: "نعم",
        btnNo: "لا",
        analyzing: "جاري التحليل...",
        confidence: "نسبة دقة الذكاء الاصطناعي",
        adviceTitle: "توصيات \"نَفَس\" المخصصة:",
        positiveResult: "⚠️ يتطلب مراجعة طبية",
        negativeResult: "✅ نتائج مبدئية مطمئنة",
        mapTitle: "🏥 أقرب المستشفيات والعيادات لك:",
        serverError: "❌ حدث خطأ في الاتصال بالسيرفر.",
        langBtn: "English",
        myLocation: "موقعك الحالي",
        tipLabel: "نصيحة لك: ",            // تمت الإضافة
        btnRestart: "إجراء فحص جديد",      // تمت الإضافة
        qCounter: "السؤال {current} من {total}",
        validationError: "الرجاء الإجابة على السؤال الحالي للمتابعة.",
        ageError: "العمر يجب أن يكون بين 21 و 87."
    },
    en: {
        appTitle: "Nafas",
        appSubtitle: "AI for your peace of mind",
        introBrief: "Nafas is an AI-powered system that provides an initial assessment of lung health by analyzing user symptoms and risk factors. It aims to deliver early insights and personalized recommendations to help users decide whether to seek medical consultation.",
        startBtn: "Start Assessment Now",
        btnNext: "Next",
        btnAnalyze: "Analyze Result ➔",
        btnBack: "Back",
        btnYes: "Yes",
        btnNo: "No",
        analyzing: "Analyzing...",
        confidence: "AI Confidence Score",
        adviceTitle: "Nafas Personalized Recommendations:",
        positiveResult: "⚠️ Requires Medical Review",
        negativeResult: "✅ Reassuring Initial Results",
        mapTitle: "🏥 Nearest Hospitals and Clinics:",
        serverError: "❌ Server connection error.",
        langBtn: "عربي",
        myLocation: "Your Current Location",
        tipLabel: "Tip for you: ",         // تمت الإضافة
        btnRestart: "Start New Test",      // تمت الإضافة
        qCounter: "Question {current} out of {total}",
        validationError: "Please answer the current question to proceed.",
        ageError: "Age must be between 21 and 87."
    }
};

// --- 2. مصفوفة الأسئلة ثنائية اللغة ---
const questions = [
    { id: 'GENDER', label: { ar: 'دعنا نتعرف عليك، ما هو الجنس؟', en: 'Let us know you, what is your gender?' }, type: 'select', options: [{ v: 'M', t: { ar: 'ذكر', en: 'Male' } }, { v: 'F', t: { ar: 'أنثى', en: 'Female' } }] },
    { id: 'AGE', label: { ar: 'كم عمرك؟', en: 'How old are you?' }, type: 'number' },
    { id: 'SMOKING', label: { ar: 'هل أنت مدخن؟', en: 'Do you smoke?' }, type: 'radio' },
    { id: 'YELLOW_FINGERS', label: { ar: 'هل تلاحظ اصفراراً في أصابعك؟', en: 'Do you notice yellowing of your fingers?' }, type: 'radio' },
    { id: 'ANXIETY', label: { ar: 'هل تعاني من القلق المستمر؟', en: 'Do you suffer from constant anxiety?' }, type: 'radio' },
    { id: 'PEER_PRESSURE', label: { ar: 'هل البيئة المحيطة تشجع على التدخين؟', en: 'Does your environment encourage smoking?' }, type: 'radio' },
    { id: 'CHRONIC_DISEASE', label: { ar: 'هل تعاني من أمراض مزمنة؟', en: 'Do you have chronic diseases?' }, type: 'radio' },
    { id: 'FATIGUE', label: { ar: 'هل تشعر بإرهاق وتعب دائم؟', en: 'Do you feel constant fatigue?' }, type: 'radio' },
    { id: 'ALLERGY', label: { ar: 'هل تعاني من حساسية تنفسية؟', en: 'Do you have respiratory allergies?' }, type: 'radio' },
    { id: 'WHEEZING', label: { ar: 'هل تسمع صوت صفير في صدرك؟', en: 'Do you experience wheezing?' }, type: 'radio' },
    { id: 'ALCOHOL_CONSUMING', label: { ar: 'هل تستهلك المشروبات الكحولية؟', en: 'Do you consume alcohol?' }, type: 'radio' },
    { id: 'COUGHING', label: { ar: 'هل تعاني من سعال مستمر؟', en: 'Do you have a persistent cough?' }, type: 'radio' },
    { id: 'SHORTNESS_OF_BREATH', label: { ar: 'هل تشعر بضيق في التنفس؟', en: 'Do you experience shortness of breath?' }, type: 'radio' },
    { id: 'SWALLOWING_DIFFICULTY', label: { ar: 'هل تواجه صعوبة أثناء البلع؟', en: 'Do you have difficulty swallowing?' }, type: 'radio' },
    { id: 'CHEST_PAIN', label: { ar: 'هل تشعر بألم في الصدر؟', en: 'Do you experience chest pain?' }, type: 'radio' }
];

// --- المتغيرات العامة ---
let answers = {};
let currentStep = 0;
const API_BASE_URL = 'http://127.0.0.1:8000';

// --- 3. التهيئة وتغيير اللغة ---
document.addEventListener('DOMContentLoaded', async () => {
    applyTranslations();
    try {
        const res = await fetch(`${API_BASE_URL}/api/daily-tips?lang=${currentLang}`);
        if (res.ok) {
            const data = await res.json();
            document.getElementById('daily-tip-text').innerText = data.tip;
        }
    } catch (e) {
        document.getElementById('daily-tip-text').innerText = currentLang === 'ar' ? "حافظ على صحة رئتيك من خلال التنفس العميق وتجنب التدخين." : "Keep your lungs healthy through deep breathing and avoiding smoking.";
    }
});

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    applyTranslations();

    if (document.getElementById('hero-section').classList.contains('active-screen')) {
        fetch(`${API_BASE_URL}/api/daily-tips?lang=${currentLang}`)
            .then(res => res.json())
            .then(data => document.getElementById('daily-tip-text').innerText = data.tip)
            .catch(e => console.error(e));
    }
}

function applyTranslations() {
    const t = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.innerText = t.langBtn;

    const brandTitle = document.querySelector('.brand-title');
    if (brandTitle) brandTitle.innerText = t.appTitle;

    const subtitle = document.querySelector('.subtitle');
    if (subtitle) subtitle.innerText = t.appSubtitle;

    const introText = document.getElementById('intro-brief-text');
    if (introText) introText.innerText = t.introBrief;

    const startBtn = document.querySelector('#hero-section .primary-btn');
    if (startBtn) startBtn.innerText = t.startBtn;

    const adviceTitle = document.querySelector('.ai-advice-box h3');
    if (adviceTitle) adviceTitle.innerText = t.adviceTitle;

    const mapTitle = document.querySelector('#map-container h3');
    if (mapTitle) mapTitle.innerText = t.mapTitle;

    // --- تحديث النصوص المضافة حديثاً ---
    const tipLabel = document.getElementById('result-tip-label');
    if (tipLabel) tipLabel.innerText = t.tipLabel;

    const btnRestart = document.getElementById('btn-restart');
    if (btnRestart) btnRestart.innerText = t.btnRestart;

    renderQuestions();
    updateUI();
}

// --- 4. إدارة الأسئلة والواجهة ---
function startAssessment() {
    document.getElementById('hero-section').classList.replace('active-screen', 'hidden-screen');
    document.getElementById('wizard-section').classList.replace('hidden-screen', 'active-screen');
    document.getElementById('global-logo-container').style.display = 'block';
    updateUI();
}

function renderQuestions() {
    const container = document.getElementById('question-container');
    container.innerHTML = '';
    const t = translations[currentLang];

    questions.forEach((q, index) => {

        const slide = document.createElement('div');
        slide.className = `question-slide ${index === currentStep ? 'active' : ''}`;
        slide.id = `q-slide-${index}`;

        let inputHTML = '';
        if (q.type === 'number') {
            const placeholder = currentLang === 'ar' ? 'أدخل الرقم هنا' : 'Enter number here';
            const value = answers[q.id] !== undefined ? answers[q.id] : 0;
            inputHTML = `<input type="number" min="21" max="87" class="input-field" value="${value}" onchange="saveAnswer('${q.id}', this.value)" placeholder="${placeholder}">`;
        } else if (q.type === 'select') {
            const placeholder = currentLang === 'ar' ? 'اختر...' : 'Select...';
            let opts = `<option value="" disabled ${answers[q.id] === undefined ? 'selected' : ''}>${placeholder}</option>`;
            opts += q.options.map(o => `<option value="${o.v}" ${answers[q.id] === o.v ? 'selected' : ''}>${o.t[currentLang]}</option>`).join('');
            inputHTML = `<select class="select-field" onchange="saveAnswer('${q.id}', this.value)">${opts}</select>`;
        } else if (q.type === 'radio') {
            const isYes = answers[q.id] === 2;
            const isNo = answers[q.id] === 1;
            inputHTML = `
                <div class="radio-group">
                    <button type="button" class="radio-btn ${isYes ? 'selected' : ''}" id="btn-yes-${q.id}" onclick="selectRadio('${q.id}', 2)">${t.btnYes}</button>
                    <button type="button" class="radio-btn ${isNo ? 'selected' : ''}" id="btn-no-${q.id}" onclick="selectRadio('${q.id}', 1)">${t.btnNo}</button>
                </div>
            `;
        }

        slide.innerHTML = `<h3 class="question-label">${q.label[currentLang]}</h3> ${inputHTML}`;
        container.appendChild(slide);
    });
}

function saveAnswer(id, value) { answers[id] = (id === 'GENDER') ? value : parseInt(value); }

function selectRadio(id, value) {
    saveAnswer(id, value);
    document.getElementById(`btn-yes-${id}`).classList.remove('selected');
    document.getElementById(`btn-no-${id}`).classList.remove('selected');
    document.getElementById(value === 2 ? `btn-yes-${id}` : `btn-no-${id}`).classList.add('selected');
    
    // Auto-advance
    setTimeout(() => {
        nextQuestion();
    }, 400);
}

function updateUI() {
    const errorEl = document.getElementById('validation-error');
    if (errorEl) {
        errorEl.innerText = '';
        errorEl.classList.remove('visible');
    }

    const t = translations[currentLang];

    document.querySelectorAll('.question-slide').forEach((el, i) => {
        el.classList.toggle('active', i === currentStep);
    });

    const qCounterStr = t.qCounter.replace('{current}', currentStep + 1).replace('{total}', questions.length);
    const counterEl = document.getElementById('q-counter');
    if (counterEl) counterEl.innerText = qCounterStr;

    const progress = ((currentStep + 1) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    const btnBack = document.getElementById('btn-back');
    if (btnBack) {
        btnBack.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
        btnBack.innerText = t.btnBack;
    }

    const btnNext = document.getElementById('btn-next');
    if (btnNext) {
        btnNext.innerText = currentStep === questions.length - 1 ? t.btnAnalyze : t.btnNext;
    }
}

function prevQuestion() {
    if (currentStep > 0) { currentStep--; updateUI(); }
}

async function nextQuestion() {
    const currentQ = questions[currentStep];
    const val = answers[currentQ.id];
    const t = translations[currentLang];
    const errorEl = document.getElementById('validation-error');
    
    if (errorEl) {
        errorEl.innerText = '';
        errorEl.classList.remove('visible');
    }
    
    if (val === undefined || val === '') {
        if (errorEl) {
            errorEl.innerText = t.validationError;
            errorEl.classList.add('visible');
        }
        return;
    }
    
    if (currentQ.type === 'number') {
        const ageVal = parseInt(val);
        if (isNaN(ageVal) || ageVal < 21 || ageVal > 87) {
            if (errorEl) {
                errorEl.innerText = t.ageError;
                errorEl.classList.add('visible');
            }
            return;
        }
    }

    if (currentStep < questions.length - 1) {
        currentStep++;
        updateUI();
    } else {
        submitData();
    }
}

// --- 5. الاتصال بالخادم وعرض النتيجة ---
async function submitData() {
    document.getElementById('wizard-section').classList.replace('active-screen', 'hidden-screen');
    document.getElementById('result-section').classList.replace('hidden-screen', 'active-screen');

    const t = translations[currentLang];
    const heading = document.getElementById('result-heading');
    heading.innerText = t.analyzing;

    try {
        answers.LANG = currentLang;

        const response = await fetch(`${API_BASE_URL}/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(answers)
        });
        const data = await response.json();

        const isPositive = data.prediction === 'YES';
        const resultSection = document.getElementById('result-section');

        if (isPositive) {
            resultSection.classList.remove('negative-layout');
            heading.innerText = t.positiveResult;
            heading.style.color = '#ee2e31';

            findNearbyClinics();
        } else {
            resultSection.classList.add('negative-layout');
            heading.innerText = t.negativeResult;
        }

        document.getElementById('ai-advice-text').innerText = data.ai_advice;

        const dailyTipElement = document.getElementById('result-daily-tip-text');
        if (dailyTipElement && data.daily_tip) {
            dailyTipElement.innerText = data.daily_tip;
        }

    } catch (error) {
        heading.innerText = t.serverError;
        console.error("Error during prediction:", error);
    }
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = (progress * (end - start) + start).toFixed(1);
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}

// --- 6. إعدادات خرائط جوجل ---
let map;
let service;
let infowindow;

function initMap() {
    infowindow = new google.maps.InfoWindow();
}

function findNearbyClinics() {
    const mapContainer = document.getElementById('map-container');
    mapContainer.style.display = 'flex';

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                setupMapAndSearch(userLocation);
            },
            () => {
                const fallbackLocation = { lat: 32.0728, lng: 36.0880 };
                setupMapAndSearch(fallbackLocation);
            }
        );
    } else {
        const fallbackLocation = { lat: 32.0728, lng: 36.0880 };
        setupMapAndSearch(fallbackLocation);
    }
}

function setupMapAndSearch(location) {
    const t = translations[currentLang];

    map = new google.maps.Map(document.getElementById("map"), {
        center: location,
        zoom: 13,
        styles: [
            { featureType: "poi", stylers: [{ visibility: "off" }] },
            { featureType: "poi.medical", stylers: [{ visibility: "on" }] },
            { featureType: "transit", stylers: [{ visibility: "off" }] }
        ]
    });

    new google.maps.Marker({
        position: location,
        map: map,
        icon: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
        title: t.myLocation
    });

    const request = {
        location: location,
        radius: '5000',
        keyword: 'مستشفى OR عيادة طبية OR مركز طبي OR عيادة صدرية'
    };

    service = new google.maps.places.PlacesService(map);
    service.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
            for (let i = 0; i < results.length; i++) {
                const placeName = results[i].name;
                const excludedWords = ["أسنان", "تجميل", "بيطري", "عيون", "جلدية", "نساء", "ولادة", "نفسية"];
                const isExcluded = excludedWords.some(word => placeName.includes(word));

                if (!isExcluded) {
                    createMarker(results[i]);
                }
            }
        }
    });
}

function createMarker(place) {
    if (!place.geometry || !place.geometry.location) return;

    const marker = new google.maps.Marker({
        map,
        position: place.geometry.location,
    });

    google.maps.event.addListener(marker, "click", () => {
        infowindow.setContent(`<div style="color: black; font-family: 'Tajawal', sans-serif; direction: ${currentLang === 'ar' ? 'rtl' : 'ltr'};"><strong>${place.name}</strong><br>${place.vicinity || ''}</div>`);
        infowindow.open(map, marker);
    });
}