import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import router from './src/Router/questionRouter.js';

const app = express();

app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://interview-quiz-git-main-naina-nabisaths-projects.vercel.app'
    ]
}))

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Connected');
});

app.use('/api/questions', router);

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log('Server running...');
});