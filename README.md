 AI Recruiter App (MERN Stack) - Testing Version

Backend folder: **server**  
Frontend folder: **ai-recruiter-client**

---

## 1️⃣ Prerequisites
- Node.js installed
- MongoDB connection string (Atlas or local)
- Google OAuth Client ID

---

## 2️⃣ Backend Setup (server)

### Install dependencies
```bash
cd server
npm install
Required packages:

nginx
Copy
Edit
express
mongoose
dotenv
cors
jsonwebtoken
bcryptjs
google-auth-library
Create .env file in server folder
env
Copy
Edit
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
Start backend
bash
Copy
Edit
npm run dev   # for development (with nodemon)
# or
npm start     # normal run
Backend runs at: http://localhost:5000

3️⃣ Frontend Setup (ai-recruiter-client)
Install dependencies
bash
Copy
Edit
cd ai-recruiter-client
npm install
Start frontend
bash
Copy
Edit
npm start
Frontend runs at: http://localhost:3000

4️⃣ API Routes
Admin (/api/admin)
POST /register → Register admin

POST /login → Login admin

PUT /addinfo → Add/update admin info (JWT required)

GET /getinfo → Get admin info (JWT required)

Candidate (/api/candidate)
POST /register → Register candidate

POST /login → Login candidate

POST /google-login → Google login

PUT /addinfo → Add/update candidate info (JWT required)

GET /getinfo → Get candidate info (JWT required)

5️⃣ How to Run Full Project
Open two terminals:

Terminal 1: Backend

bash
Copy
Edit
cd server
npm run dev
Terminal 2: Frontend

bash
Copy
Edit
cd ai-recruiter-client
npm start
