const form = document.getElementById('predictForm');
const outJson = document.getElementById('outJson');
const probabiltyEl = document.getElementById('probabilityValue');
const prediction = document.getElementById('prediction');
const showJsonBtn = document.getElementById('showJson');
// Use Vite environment variable when available: VITE_BACKEND_URL
// Falls back to the hardcoded local URL if not provided.
const backendBase =
    import.meta.env &&
    import.meta.env.VITE_BACKEND_URL ?
    import.meta.env.VITE_BACKEND_URL :
    'http://127.0.0.1:8000';
const BACKEND_URL = `${backendBase.replace(/\/$/, '')}/predict`;

function buildPayload(formData) {
    const payload = {
        Age: Number(formData.get('Age')),
        RestingBP: Number(formData.get('RestingBP')),
        Cholesterol: Number(formData.get('Cholesterol')),
        FastingBS: Number(formData.get('FastingBS')),
        MaxHR: Number(formData.get('MaxHR')),
        Oldpeak: Number(formData.get('Oldpeak')),
        Sex_M: 0,
        ChestPainType_ATA: 0,
        ChestPainType_NAP: 0,
        ChestPainType_TA: 0,
        RestingECG_Normal: 0,
        RestingECG_ST: 0,
        ExerciseAngina_Y: 0,
        ST_Slope_Flat: 0,
        ST_Slope_Up: 0
    };

    const sex = formData.get('Sex');
    payload.Sex_M = sex === 'M' ? 1 : 0;

    const chest = formData.get('ChestPainType');
    if (chest === 'ATA') payload.ChestPainType_ATA = 1;
    if (chest === 'NAP') payload.ChestPainType_NAP = 1;
    if (chest === 'TA') payload.ChestPainType_TA = 1;

    const restecg = formData.get('RestingECG');
    if (restecg === 'Normal') payload.RestingECG_Normal = 1;
    if (restecg === 'ST') payload.RestingECG_ST = 1;

    const exercise = formData.get('ExerciseAngina');
    payload.ExerciseAngina_Y = exercise === 'Y' ? 1 : 0;

    const slope = formData.get('ST_Slope');
    if (slope === 'Flat') payload.ST_Slope_Flat = 1;
    if (slope === 'Up') payload.ST_Slope_Up = 1;
    return payload;
}

if (showJsonBtn) {
    showJsonBtn.addEventListener('click', () => {
        if (!form) return;
        const fd = new FormData(form);
        const payload = buildPayload(fd);
        if (outJson) outJson.textContent = JSON.stringify(payload, null, 2);
    });
} else {}

if (form) {
    form.addEventListener('submit', async(e) => {
        e.preventDefault();
        probabiltyEl.textContent = '(sending...)';
        const fd = new FormData(form);
        const payload = buildPayload(fd);
        if (outJson) outJson.textContent = JSON.stringify(payload, null, 2);

        try {
            const res = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            probabiltyEl.textContent = "Probability of heart disease: " + data.risk_probability;
            if (data.prediction === 1) {
                prediction.textContent = 'High Risk';
                prediction.style.color = 'red';
            } else {
                prediction.textContent = 'Low Risk';
                prediction.style.color = 'green';
            }
        } catch (err) {
            probabiltyEl.textContent = 'Error: ' + (err.message || err);
        }
    });
} else {}