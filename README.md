MERN AI Interview Quiz

An AI-powered interview preparation platform built using the MERN Stack. This application automatically generates MERN Stack interview questions using Google Gemini AI, helping developers practice their technical knowledge and improve their interview preparation.

Live Demo: https://frontend-mern-virid.vercel.app/

Features

AI-Generated Questions: Automatically generates interview questions using Google Gemini AI.
MERN Stack Focused: Questions cover MongoDB, Express.js, React.js, Node.js, and MERN Stack concepts.
Customizable Quiz: Choose a topic and number of questions.
Multiple Choice Questions: Each question contains four answer options.
Instant Feedback: Check your answers and learn from explanations.
Learning Explanations: Understand why an answer is correct.
Responsive UI: Simple and user-friendly interface.

Tech Stack

Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React

Backend
- Node.js
- Express.js
- Google Gemini AI API
- CORS
- dotenv

Deployment
- Frontend: Vercel
- Backend: Render

Project Structure

MERN-AI-QUIZ/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── Controller/
    │   │   └── questionController.js
    │   └── Router/
    │       └── questionRoutes.js
    ├── server.js
    ├── package.json
    └── .env


 Getting Started

Follow these steps to run the project locally.
1. Clone the Repository
   git clone YOUR_GITHUB_REPOSITORY_URL
2. Setup the Frontend
    cd frontend
    npm install
    npm run dev

The frontend will run at: http://localhost:5173
3. Setup the Backend
    cd backend
    npm install

Create a `.env` file inside the backend folder:
GEMINI_API_KEY=your_gemini_api_key
Start the backend:
npm run dev
The backend will run at: http://localhost:5000


API Configuration

This project uses the Google Gemini API to generate interview questions.

1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Generate your Gemini API key.
3. Add the key to your backend `.env` file.
4. Restart the backend server.

API Endpoint

POST  `/api/questions/generate` 

Example Request

{
  "topic": "React",
  "count": 10
}

Live Deployment

Frontend: https://frontend-mern-virid.vercel.app/
Backend: Hosted on Render.

Project Objective

The main objective of this project is to make MERN Stack interview preparation easier and more interactive through AI-generated questions.

Instead of manually adding questions, the application uses Google Gemini AI to generate fresh questions dynamically based on the selected topic.

Developed as a full-stack web development project using the MERN Stack and Google Gemini AI.

---

⭐ If you find this project useful, don't forget to give it a star!
