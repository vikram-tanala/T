
# TodoApp MERN (Rewritten from Mage/Wasp to pure MERN)

## Structure
```
backend/  # Node + Express + MongoDB (Mongoose + JWT)
frontend/ # React (Vite)
```

## Quick Start
1) Start backend
```bash
cd backend
npm install
cp .env.example .env  # set MONGODB_URI if needed
npm run dev
```
2) Start frontend
```bash
cd ../frontend
npm install
echo "VITE_API_URL=http://localhost:4000" > .env
npm run dev
```
Login/Signup then manage your tasks.
