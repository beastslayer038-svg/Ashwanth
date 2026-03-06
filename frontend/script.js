// Multi-Language Support for Input Placeholders
const placeholders = {
    nitrogen: {
        en: "Nitrogen",
        ta: "தழைச்சத்து (Nitrogen)",
        te: "నత్రజని (Nitrogen)",
        hi: "नाइट्रोजन (Nitrogen)"
    },
    phosphorus: {
        en: "Phosphorus",
        ta: "மணிச்சத்து (Phosphorus)",
        te: "భాస్వరం (Phosphorus)",
        hi: "फास्फोरस (Phosphorus)"
    },
    potassium: {
        en: "Potassium",
        ta: "சாம்பல் சத்து (Potassium)",
        te: "పొటాషియం (Potassium)",
        hi: "पोटैशियम (Potassium)"
    },
    temperature: {
        en: "Temperature °C",
        ta: "வெப்பநிலை °C (Temperature)",
        te: "ఉష్ణోగ్రత °C (Temperature)",
        hi: "तापमान °C (Temperature)"
    },
    humidity: {
        en: "Humidity %",
        ta: "ஈரப்பதம் % (Humidity)",
        te: "తేమ % (Humidity)",
        hi: "नमी % (Humidity)"
    },
    ph: {
        en: "Soil pH",
        ta: "மண் pH (Soil pH)",
        te: "నేల pH (Soil pH)",
        hi: "मिट्टी का पीएच (Soil pH)"
    },
    rainfall: {
        en: "Rainfall mm",
        ta: "மழைப்பொழிவு mm (Rainfall)",
        te: "వర్షపాతం mm (Rainfall)",
        hi: "वर्षा mm (Rainfall)"
    },
    wtemp: {
        en: "Temperature °C",
        ta: "வெப்பநிலை °C (Temperature)",
        te: "ఉష్ణోగ్రత °C (Temperature)",
        hi: "तापमान °C (Temperature)"
    },
    whum: {
        en: "Humidity %",
        ta: "ஈரப்பதம் % (Humidity)",
        te: "తేమ % (Humidity)",
        hi: "नमी % (Humidity)"
    },
    soil: {
        en: "Soil Moisture %",
        ta: "மண் ஈரப்பதம் % (Soil Moisture)",
        te: "నేల తేమ % (Soil Moisture)",
        hi: "मिट्टी की नमी % (Soil Moisture)"
    },
    wrain: {
        en: "Rainfall mm",
        ta: "மழைப்பொழிவு mm (Rainfall)",
        te: "వర్షపాతం mm (Rainfall)",
        hi: "वर्षा mm (Rainfall)"
    },
    ycrop: {
        en: "Crop Name",
        ta: "பயிர் பெயர் (Crop Name)",
        te: "పంట పేరు (Crop Name)",
        hi: "फसल का नाम (Crop Name)"
    },
    ytemp: {
        en: "Temperature °C",
        ta: "வெப்பநிலை °C (Temperature)",
        te: "ఉష్ణోగ్రత °C (Temperature)",
        hi: "तापमान °C (Temperature)"
    },
    yrain: {
        en: "Rainfall mm",
        ta: "மழைப்பொழிவு mm (Rainfall)",
        te: "వర్షపాతం mm (Rainfall)",
        hi: "वर्षा mm (Rainfall)"
    },
    yhum: {
        en: "Humidity %",
        ta: "ஈரப்பதம் % (Humidity)",
        te: "తేమ % (Humidity)",
        hi: "नमी % (Humidity)"
    },
    ysoil: {
        en: "Soil Moisture %",
        ta: "மண் ஈரப்பதம் % (Soil Moisture)",
        te: "నేల తేమ % (Soil Moisture)",
        hi: "मिट्टी की नमी % (Soil Moisture)"
    },
    yn: {
        en: "Nitrogen",
        ta: "தழைச்சத்து (Nitrogen)",
        te: "నత్రజని (Nitrogen)",
        hi: "नाइट्रोजन (Nitrogen)"
    },
    yp: {
        en: "Phosphorus",
        ta: "மணிச்சத்து (Phosphorus)",
        te: "భాస్వరం (Phosphorus)",
        hi: "फास्फोरस (Phosphorus)"
    },
    yk: {
        en: "Potassium",
        ta: "சாம்பல் சத்து (Potassium)",
        te: "పొటాషియం (Potassium)",
        hi: "पोटैशियम (Potassium)"
    }
};

const labels = {
    leafImageLabel: {
        en: "📸 Choose Leaf Image",
        ta: "📸 இலை படத்தை தேர்ந்தெடுக்கவும் (Choose Leaf Image)",
        te: "📸 ఆకు చిత్రాన్ని ఎంచుకోండి (Choose Leaf Image)",
        hi: "📸 पत्ती की छवि चुनें (Choose Leaf Image)"
    }
};

function changeLanguage() {
    const lang = document.getElementById("languageSelect").value;

    // Update input placeholders
    for (const [id, translations] of Object.entries(placeholders)) {
        const element = document.getElementById(id);
        if (element) {
            let baseTranslation = translations[lang];
            let eg = "";
            if (id === 'nitrogen' || id === 'yn') eg = " (e.g. 90)";
            else if (id === 'phosphorus' || id === 'yp') eg = " (e.g. 42)";
            else if (id === 'potassium' || id === 'yk') eg = " (e.g. 43)";
            else if (id === 'temperature' || id === 'wtemp' || id === 'ytemp') eg = " (e.g. 28)";
            else if (id === 'humidity' || id === 'whum' || id === 'yhum') eg = " (e.g. 75)";
            else if (id === 'ph') eg = " (e.g. 6.5)";
            else if (id === 'rainfall' || id === 'wrain' || id === 'yrain') eg = " (e.g. 180)";
            else if (id === 'soil' || id === 'ysoil') eg = " (e.g. 25)";
            else if (id === 'ycrop') eg = " (e.g. Rice, Wheat, Maize)";

            // Re-adjust for exactly matching the original e.g. values without being perfectly dry
            if (id === 'wtemp') eg = " (e.g. 32)";
            if (id === 'whum') eg = " (e.g. 60)";
            if (id === 'wrain') eg = " (e.g. 20)";
            if (id === 'ysoil') eg = " (e.g. 50)";

            element.placeholder = baseTranslation + eg;
        }
    }

    // Update label
    const leafLabel = document.querySelector('label[for="leafImage"]');
    if (leafLabel) {
        leafLabel.textContent = labels.leafImageLabel[lang];
    }
}

// Navigation logic
function showSection(sectionId) {
    // Hide all containers
    const containers = document.querySelectorAll('.container');
    containers.forEach(container => {
        container.classList.remove('active');
        container.classList.add('hidden');
    });

    // Show the targeted section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        targetSection.classList.add('active');
    }
}

// -----------------------------------------------------
// Existing Prediction Logic (Placeholders/Implementation)
// -----------------------------------------------------

const API_BASE_URL = "http://127.0.0.1:8000";

async function predictCrop() {
    const resultEl = document.getElementById('cropResult');
    resultEl.innerHTML = "Processing...";
    resultEl.style.color = "#FFC107"; // Yellow for processing

    const data = {
        nitrogen: parseFloat(document.getElementById('nitrogen').value),
        phosphorus: parseFloat(document.getElementById('phosphorus').value),
        potassium: parseFloat(document.getElementById('potassium').value),
        temperature: parseFloat(document.getElementById('temperature').value),
        humidity: parseFloat(document.getElementById('humidity').value),
        ph: parseFloat(document.getElementById('ph').value),
        rainfall: parseFloat(document.getElementById('rainfall').value)
    };

    // Basic validation
    for (const key in data) {
        if (isNaN(data[key])) {
            resultEl.innerHTML = "❌ Please fill out all fields with valid numbers.";
            resultEl.style.color = "#f44336"; // Red for error
            return;
        }
    }

    try {
        const response = await fetch(`${API_BASE_URL}/crop/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`API Request failed (${response.status}): ${errText}`);
        }

        const result = await response.json();

        resultEl.innerHTML = `✅ Recommended Crop: <strong style="color: #4CAF50; font-size: 1.5rem; display: block; margin-top: 10px;">${result.recommended_crop.toUpperCase()}</strong>`;
        resultEl.style.color = "white";

    } catch (error) {
        console.error(error);
        resultEl.innerHTML = `❌ ${error.message}`;
        resultEl.style.color = "#f44336";
    }
}

async function predictWater() {
    const resultEl = document.getElementById('waterResult');
    resultEl.innerHTML = "Processing...";
    resultEl.style.color = "#FFC107";

    const data = {
        temperature: parseFloat(document.getElementById('wtemp').value),
        humidity: parseFloat(document.getElementById('whum').value),
        soil_moisture: parseFloat(document.getElementById('soil').value),
        rainfall: parseFloat(document.getElementById('wrain').value)
    };

    for (const key in data) {
        if (isNaN(data[key])) {
            resultEl.innerHTML = "❌ Please fill out all fields with valid numbers.";
            resultEl.style.color = "#f44336";
            return;
        }
    }

    try {
        const response = await fetch(`${API_BASE_URL}/water/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`API Request failed (${response.status}): ${errText}`);
        }

        const result = await response.json();

        resultEl.innerHTML = `✅ Water Status: <strong style="color: #2196F3; font-size: 1.3rem; display: block; margin-top: 10px;">${result.water_scarcity_status.toUpperCase()}</strong>
                              <br><span style="font-size: 1rem; font-weight: 300; opacity: 0.8;">Required Water: ${result.required_water_liters}L</span>`;
        resultEl.style.color = "white";

    } catch (error) {
        console.error(error);
        resultEl.innerHTML = `❌ ${error.message}`;
        resultEl.style.color = "#f44336";
    }
}

async function predictDisease() {
    const resultEl = document.getElementById('diseaseResult');
    const fileInput = document.getElementById('leafImage');

    if (fileInput.files.length === 0) {
        resultEl.innerHTML = "❌ Please select an image first.";
        resultEl.style.color = "#f44336";
        return;
    }

    resultEl.innerHTML = "Analyzing Image...";
    resultEl.style.color = "#FFC107";

    const data = {
        image_name: fileInput.files[0].name
    };

    try {
        const response = await fetch(`${API_BASE_URL}/disease/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            resultEl.innerHTML = `✅ Detection Result: <strong style="color: #ff9800; font-size: 1.3rem; display: block; margin-top: 10px;">${result.disease.toUpperCase()}</strong>`;
            resultEl.style.color = "white";
        } else {
            resultEl.innerHTML = "❌ API Error: " + (result.detail || "Unknown error");
            resultEl.style.color = "#f44336";
        }

    } catch (error) {
        console.error(error);
        resultEl.innerHTML = `❌ ${error.message}`;
        resultEl.style.color = "#f44336";
    }
}

async function predictYield() {
    const resultEl = document.getElementById('yieldResult');
    resultEl.innerHTML = "Calculating yield...";
    resultEl.style.color = "#FFC107";

    const data = {
        crop: document.getElementById('ycrop').value.trim(),
        temperature: parseFloat(document.getElementById('ytemp').value),
        rainfall: parseFloat(document.getElementById('yrain').value),
        humidity: parseFloat(document.getElementById('yhum').value),
        soil_moisture: parseFloat(document.getElementById('ysoil').value),
        nitrogen: parseFloat(document.getElementById('yn').value),
        phosphorus: parseFloat(document.getElementById('yp').value),
        potassium: parseFloat(document.getElementById('yk').value)
    };

    // Validate crop name
    if (!data.crop) {
        resultEl.innerHTML = "❌ Please enter a crop name.";
        resultEl.style.color = "#f44336";
        return;
    }

    // Validate numeric fields
    const numericFields = ['temperature', 'rainfall', 'humidity', 'soil_moisture', 'nitrogen', 'phosphorus', 'potassium'];
    for (const field of numericFields) {
        if (isNaN(data[field])) {
            resultEl.innerHTML = "❌ Please fill out all fields with valid numbers.";
            resultEl.style.color = "#f44336";
            return;
        }
    }

    try {
        const response = await fetch(`${API_BASE_URL}/yield/predict-yield`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`API Request failed (${response.status}): ${errText}`);
        }

        const result = await response.json();

        if (result.error) {
            resultEl.innerHTML = `❌ Error: ${result.error}`;
            resultEl.style.color = "#f44336";
        } else {
            const yieldValue = result.predicted_yield_kg_per_hectare;
            const confidence = result.confidence;
            const confidenceColor = confidence === "High" ? "#4CAF50" : (confidence === "Medium" ? "#FFC107" : "#f44336");
            
            resultEl.innerHTML = `✅ Predicted Yield: <strong style="color: #8BC34A; font-size: 1.5rem; display: block; margin-top: 10px;">${yieldValue} kg/hectare</strong>
                                  <br><span style="font-size: 1rem; font-weight: 300; opacity: 0.8; margin-top: 10px;">Confidence: <span style="color: ${confidenceColor}; font-weight: 600;">${confidence}</span></span>`;
            resultEl.style.color = "white";
        }

    } catch (error) {
        console.error(error);
        // show detailed message so user knows if server unreachable
        resultEl.innerHTML = `❌ ${error.message}`;
        resultEl.style.color = "#f44336";
    }
}


// -----------------------------------------------------
// Voice input support (webkitSpeechRecognition / SpeechRecognition)
// -----------------------------------------------------

// simple number words dictionaries for supported locales
const numberWords = {
    en: {
        zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9,
        ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14, fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19,
        twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90,
        hundred:100
    },
    hi: {
        शून्य:0, एक:1, दो:2, तीन:3, चार:4, पांच:5, छह:6, सात:7, आठ:8, नौ:9,
        दस:10, ग्यारह:11, बारह:12, तेरह:13, चौदह:14, पंद्रह:15, सोलह:16, सत्रह:17, अठारह:18, उन्नीस:19,
        बीस:20, तीस:30, चालीस:40, पचास:50, साठ:60, सत्तर:70, अस्सी:80, नब्बे:90,
        सौ:100
    },
    ta: {
        பூஜ்ஜியம்:0, ஒன்று:1, இரண்டு:2, மூன்று:3, நான்கு:4, ஐந்து:5, ஆறு:6, ஏழு:7, எட்டு:8, ஒன்பது:9,
        பத்து:10, பதினொன்று:11, பன்னிரண்டு:12, பதிமூன்று:13, பதினான்கு:14, பதினைந்து:15, பதினாறு:16, பதினேழு:17, பதினெட்டு:18, பத்தொன்பது:19,
        இருபது:20, முப்பது:30, நாற்பது:40, ஐம்பது:50, அறுபது:60, எழுபது:70, எண்பது:80, தொண்ணூறு:90,
        நூறு:100
    },
    te: {
        సున్నా:0, ఒకటి:1, రెండు:2, మూడు:3, నలుగు:4, ఐదు:5, ఆరు:6, ఏడు:7, ఎనిమిది:8, తొమ్మిది:9,
        పది:10, పదకొండు:11, పన్నెండు:12, పదమూడు:13, పదనాలుగు:14, పదయేరు:15, పదమెను:16, పదిహేడు:17, పదెనిమిది:18, పదొమ్మిది:19,
        ఇరవై:20, ముప్పై:30, నలభై:40, యాభై:50, అరవై:60, డెబ్బై:70, ఎనభై:80, తొంభై:90,
        నూరు:100
    }
};

function wordsToNumber(text, locale) {
    if (!text) return null;
    text = text.toLowerCase().replace(/-/g, ' ').trim();
    const lang = locale.split('-')[0];
    const dict = numberWords[lang];
    if (!dict) return null;

    // first attempt: space-separated words
    const parts = text.split(/\s+/);
    let current = 0;
    let used = false;
    parts.forEach(w => {
        if (dict[w] != null) {
            const val = dict[w];
            if (val === 100) {
                current = current === 0 ? 100 : current * 100;
            } else {
                current += val;
            }
            used = true;
        }
    });
    if (used && current !== 0) return current;

    // fallback: try substring matching for concatenated forms
    let total = 0;
    let remaining = text;
    const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
    keys.forEach(k => {
        while (remaining.includes(k)) {
            const val = dict[k];
            if (val === 100) {
                total = total === 0 ? 100 : total * 100;
            } else {
                total += val;
            }
            remaining = remaining.replace(k, '');
        }
    });
    if (total !== 0) return total;

    return null;
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function setupVoiceInputs() {
    // wrap every input in input-grid with mic button
    document.querySelectorAll('.input-grid input').forEach(input => {
        if (!input.id) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'input-with-mic';
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
        const mic = document.createElement('span');
        mic.className = 'mic-button';
        mic.dataset.target = input.id;
        mic.title = 'Voice input';
        mic.textContent = '🎤';
        wrapper.appendChild(mic);
    });

    if (!SpeechRecognition) {
        document.querySelectorAll('.mic-button').forEach(b => b.style.display = 'none');
        console.warn('SpeechRecognition not supported by browser');
        // show small banner to user
        const voiceBanner = document.createElement('div');
        voiceBanner.id = 'voice-status';
        voiceBanner.textContent = '⚠️ Voice input not supported by your browser.';
        voiceBanner.style = 'background:#ff9800;color:#000;padding:5px;text-align:center;';
        document.body.prepend(voiceBanner);
        return;
    }

    document.querySelectorAll('.mic-button').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (!input) return;
            const langSel = document.getElementById('languageSelect').value;
            const localeMap = { en: 'en-IN', ta: 'ta-IN', te: 'te-IN', hi: 'hi-IN' };
            const locale = localeMap[langSel] || 'en-IN';

            const recognition = new SpeechRecognition();
            recognition.lang = locale;
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            input.readOnly = true;
            btn.classList.add('listening');

            recognition.onresult = (event) => {
                let transcript = event.results[0][0].transcript.trim();
                let value = transcript;
                // try numeric conversion
                const numFromWords = wordsToNumber(transcript, locale);
                if (numFromWords !== null) {
                    value = numFromWords;
                } else {
                    const parsed = parseFloat(transcript.replace(/[^\d\.]/g, ''));
                    if (!isNaN(parsed)) value = parsed;
                }
                input.value = value;
                cleanup();
            };

            recognition.onerror = (e) => {
                alert('Please speak clearly');
                cleanup();
            };
            recognition.onend = cleanup;

            recognition.start();

            function cleanup() {
                input.readOnly = false;
                btn.classList.remove('listening');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupVoiceInputs();
});