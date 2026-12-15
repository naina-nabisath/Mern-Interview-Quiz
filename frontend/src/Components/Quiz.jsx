import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Quiz() {
    const navigate = useNavigate();
    const location = useLocation();

    const topic = location.state?.topic || 'MERN Stack';
    const count = location.state?.count || 10;

    const [quiz, setQuiz] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(10 * 60);

    useEffect(() => {
        const controller = new AbortController();

        const fetchQuestions = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/questions/generate`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ topic, count }),
                        signal: controller.signal
                    }
                );

                const responseText = await response.text();

console.log('Response status:', response.status);
console.log('Backend response:', responseText);

if (!responseText) {
    throw new Error('Backend returned an empty response.');
}

let data;

try {
    data = JSON.parse(responseText);
} catch {
    throw new Error('Backend did not return valid JSON.');
}

if (!response.ok) {
    throw new Error(data.message || 'Unable to generate questions');
}

                if (!Array.isArray(data.questions) || data.questions.length === 0) {
                    throw new Error('No questions were generated.');
                }

                const formattedQuestions = data.questions.map((item) => ({
                    question: item.question,
                    options: item.options,
                    answer: item.options.indexOf(item.correctAnswer),
                    explanation: item.explanation,
                    topic: item.topic
                }));

                if (formattedQuestions.some(q => q.answer === -1)) {
                    throw new Error('Invalid answer received from the server.');
                }

                setQuiz(formattedQuestions);

            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Fetch questions error:', err);
                    setError(err.message || 'Something went wrong.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchQuestions();

        return () => controller.abort();
    }, [topic, count]);

    const currentQuiz = quiz[currentQuestion];

    const answeredCount = Object.keys(selectedAnswers).length;

    const progress = quiz.length
        ? (answeredCount / quiz.length) * 100
        : 0;

    const handleAnswer = (optionIndex) => {
        if (submitted) return;

        setSelectedAnswers(prev => ({
            ...prev,
            [currentQuestion]: optionIndex
        }));
    };

    const handleNext = () => {
        if (currentQuestion < quiz.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(prev => prev - 1);
        }
    };

    const score = quiz.reduce((total, item, index) => {
        return total + (
            selectedAnswers[index] === item.answer ? 1 : 0
        );
    }, 0);

    const handleSubmit = () => {
        if (submitted || quiz.length === 0) return;

        setSubmitted(true);

        navigate('/result', {
            state: {
                passed: score >= Math.ceil(quiz.length * 0.6),
                score,
                totalQuestions: quiz.length
            }
        });
    };


    if (timeLeft === 0 && !submitted && quiz.length > 0) {
        handleSubmit();
    }

    useEffect(() => {
        if (loading || error || submitted || quiz.length === 0) {
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => Math.max(prev - 1, 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [loading, error, submitted, quiz.length]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center text-white">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#b30fa8] border-t-transparent"></div>
                <h2 className="text-2xl font-bold mt-6">
                    Generating your quiz...
                </h2>
                <p className="text-gray-400 mt-2">
                    AI is preparing your {topic} questions.
                </p>
            </div>
        );
    }

    // Error screen
    if (error) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center text-white p-5">
                <h2 className="text-2xl font-bold text-red-400">
                    Unable to load quiz
                </h2>
                <p className="mt-3 text-center">{error}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-6 bg-[#b30fa8] px-6 py-3 rounded-xl font-bold"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <nav>
                <div className="flex flex-col sm:flex-row justify-between items-center p-4 gap-4">
                    <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-[#b30fa8]">
                        MERN <span className="text-white">QUIZ</span>
                    </h1>

                    <div className="border-2 border-[#b30fa8] rounded-2xl w-fit p-2 mr-6 text-white font-bold">
                        ⏳ {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
                        {String(timeLeft % 60).padStart(2, '0')}
                    </div>
                </div>
            </nav>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 m-5">
                <div>
                    <h1 className="text-[#d411f2] font-bold">
                        TECHNICAL ASSESSMENT
                    </h1>

                    <h1 className="text-white font-bold text-3xl py-4">
                        Test Your Knowledge
                    </h1>

                    <p className="text-white">
                        Choose the correct answer for each question.
                    </p>
                </div>

                <div className="text-white border-2 border-[#292333] bg-[#292333] rounded-2xl p-3 text-center">
                    <h1>Question</h1>
                    <div className="font-bold">
                        {currentQuestion + 1}/{quiz.length}
                    </div>
                </div>
            </div>

            <div className="mx-5">
                <div className="flex justify-between text-white mb-2">
                    <h1>Your Progress</h1>
                    <span>{Math.round(progress)}%</span>
                </div>

                <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                        className="bg-[#d411f2] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-5 text-white p-5 h-fit">

                {/* Question Section */}
                <div className="w-full md:w-2/3 p-4 border-2 border-[#292333] rounded-2xl">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold m-3 mb-6">
                            Q{currentQuestion + 1}. {currentQuiz.question}
                        </h1>

                        <div className="flex flex-col gap-4">
                            {currentQuiz.options.map((opt, optIndex) => (
                                <label
                                    key={optIndex}
                                    className={`border-2 p-4 rounded-2xl cursor-pointer transition-all flex items-center gap-3
                    ${selectedAnswers[currentQuestion] === optIndex
                                            ? "border-[#d411f2] bg-[#292033]"
                                            : "border-[#292333] bg-[#1c1727] hover:border-[#d411f2]"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name={`question-${currentQuestion}`}
                                        value={optIndex}
                                        checked={selectedAnswers[currentQuestion] === optIndex}
                                        onChange={() => handleAnswer(optIndex)}
                                        disabled={submitted}
                                        className="accent-[#d411f2] w-4 h-4"
                                    />

                                    <span>{String.fromCharCode(65 + optIndex)}.</span>
                                    <span>{opt}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-between mt-8 border-t border-[#292333] pt-5">
                        <button
                            onClick={handlePrevious}
                            disabled={currentQuestion === 0 || submitted}
                            className="border-2 border-[#b30fa8] m-1 rounded-xl px-4 py-3 bg-[#b30fa8] font-bold disabled:opacity-40"
                        >
                            &lt;&lt; Previous
                        </button>

                        {currentQuestion < quiz.length - 1 ? (
                            <button
                                onClick={handleNext}
                                disabled={submitted}
                                className="border-2 border-[#b30fa8] m-1 rounded-xl px-5 py-3 bg-[#b30fa8] font-bold hover:bg-purple-700 transition"
                            >
                                Next &gt;&gt;
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                disabled={submitted}
                                className="border-2 border-[#b30fa8] m-1 rounded-xl px-5 py-3 bg-[#b30fa8] font-bold hover:bg-purple-700 transition"
                            >
                                Submit Quiz
                            </button>
                        )}
                    </div>
                </div>

                {/* Question Palette */}
                <div className="w-full md:w-1/3 border-2 border-[#292333] rounded-2xl text-white p-5 flex flex-col gap-6 h-fit">
                    <h1 className="font-bold text-2xl md:text-3xl">
                        Question Palette
                    </h1>

                    <p className="text-gray-300">
                        Track your answers
                    </p>

                    <div className="grid grid-cols-5 gap-3">
                        {quiz.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => !submitted && setCurrentQuestion(index)}
                                disabled={submitted}
                                className={`border-2 rounded-xl p-3 text-center font-bold transition
                  ${currentQuestion === index
                                        ? "border-[#d411f2] bg-[#b30fa8]"
                                        : selectedAnswers[index] !== undefined
                                            ? "border-[#b30fa8] bg-[#b30fa8]"
                                            : "border-[#292333] bg-[#292333] hover:bg-[#b30fa8]"
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                    <div className="border-t border-[#292333] pt-5 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className="w-4 h-4 rounded bg-[#b30fa8]"></span>
                            <span>Answered</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="w-4 h-4 rounded bg-[#292333] border border-gray-500"></span>
                            <span>Not Answered</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="w-4 h-4 rounded border-2 border-[#d411f2]"></span>
                            <span>Current Question</span>
                        </div>
                    </div>

                    <div className="border-t border-[#292333] pt-5 flex justify-between">
                        <div>
                            <p className="text-gray-400 text-sm">Answered</p>
                            <h2 className="font-bold text-xl">
                                {answeredCount}
                            </h2>
                        </div>

                        <div>
                            <p className="text-gray-400 text-sm">Remaining</p>
                            <h2 className="font-bold text-xl">
                                {quiz.length - answeredCount}
                            </h2>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={submitted}
                        className="w-full bg-[#b30fa8] p-3 rounded-xl font-bold hover:bg-purple-700 transition disabled:opacity-40"
                    >
                        Submit Quiz
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Quiz;
