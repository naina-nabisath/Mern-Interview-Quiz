import { GoogleGenAI } from '@google/genai';

console.log(
    "Gemini API key loaded:",
    Boolean(process.env.GEMINI_API_KEY)
);

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateQuestion = async (req, res)=>{
    try{
        const { topic = "MERN STACK", count = 10 } = req.body || {};

        const allowedTopics = [
            "MongoDB",
            "Express",
            "React",
            "Node.js",
            'MERN Stack'
        ];

        if(!allowedTopics.includes(topic)){
            return res.status(400).json({
                message: "Invalid MERN topic"
            });
        }

        const safeCount = Math.min(
            Math.max(Number(count) || 10,1 ),
            20
        );

        const prompt = `
        Generate ${safeCount} unique multiple-choice
        quiz questions about ${topic}.

        Questions must be technically accurate.
        Each question must have exactly four options.
        Include one correct answer.
        Include a short explanation.
        Do not generate questions outside MERN.`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                    question: { type: "STRING" },
                    options: {
                        type: "ARRAY",
                        items: { type: "STRING" }
                    },
                    correctAnswer: { type: "STRING" },
                    explanation: { type: "STRING" },
                    topic: { type: "STRING" }
                    },
                    required: [
                    "question",
                    "options",
                    "correctAnswer",
                    "explanation",
                    "topic"
                    ]
                }
                }
            }
        });
        const questions = JSON.parse(response.text);

        if (
        !Array.isArray(questions) ||
        questions.length !== safeCount ||
        questions.some(q =>
            !q.question ||
            !Array.isArray(q.options) ||
            q.options.length !== 4 ||
            !q.options.includes(q.correctAnswer)
        )
        ) {
        throw new Error("Invalid question format");
        }

        return res.status(200).json({
            questions: questions
        });

    } catch (error){
        console.error("Question generation error:", error);
        res.status(500).json({
            message: "Unable to generate question",
            error:error.message
        });
    }
};

export default generateQuestion; 