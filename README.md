JobConnect – MERN Stack Job Portal

A full-stack job portal built using the MERN stack that connects job seekers with recruiters. Candidates can explore job opportunities, apply for jobs and track their application status, while recruiters can post jobs and manage applications through their dashboard.

🔐 Authentication & Security

JWT-based authentication.

Password hashing using bcryptjs.

Role-based access control.

Protected frontend routes.

Backend API authorization.

🛠️ Technologies Used

Frontend

React.js

Vite

Tailwind CSS

React Router DOM

Axios

Lucide React

Redux Toolkit

React Hook Form

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT

bcryptjs

Deployment & Tools

Git and GitHub

MongoDB Atlas

Render

Vercel

VS Code

📂 Project Structure

JobConnect/
│
├── Backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── utils/
│ ├── server.js
│ └── package.json
│
├── Frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── services/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json
│
└── README.md

⚙️ Installation and Setup

1. Clone the repository

git clone https://github.com/rutujadavle13/JobConnect.git
cd JobConnect

2. Backend Setup

cd Backend
npm install

Create a .env file inside the Backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development

Start the backend:

npm run dev

Backend runs at http://localhost:5000.

3. Frontend Setup

Open another terminal:

cd Frontend
npm install

Create a .env file inside the Frontend folder:

VITE_API_URL=http://localhost:5000/api

Start the frontend:

npm run dev

Frontend runs at http://localhost:5173.
