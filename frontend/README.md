# Heart Disease Predictor Frontend (Vite)

Simple Vite frontend that builds a JSON payload suitable for the heart disease prediction backend.

Run locally:

```bash
cd heartDiseaseDetector/frontend
npm install
npm run dev
```

The app sends a POST to `/predict` on the same host — point your backend there or update `fetch` in `/src/main.js`.
