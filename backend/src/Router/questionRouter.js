import express from 'express';
import generateQuestion from '../Controller/questionController.js';

const router = express.Router();

router.post("/generate", generateQuestion);

export default router;