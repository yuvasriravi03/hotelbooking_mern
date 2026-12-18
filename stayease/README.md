# StayEase (Phase 0: backend skeleton)

## Run
    cd backend
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    # edit .env: set MONGO_URI and a real JWT_SECRET
    npm run dev

Test: GET http://localhost:5000/api/health
