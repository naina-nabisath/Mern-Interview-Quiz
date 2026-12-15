import { useLocation } from 'react-router-dom';

function Result() {
  const location = useLocation();

  const {
    passed = false,
    score = 0,
    totalQuestions = 0
  } = location.state || {};

  return (
    <div className="flex justify-center items-center w-screen min-h-screen p-10 bg-[#1c1727]">

      <div className="border-2 border-[#b30fa8] bg-[#292333] rounded-2xl p-8 w-full max-w-lg">

        <h1 className="text-center text-3xl text-white font-bold mb-8">
          MCQ Result
        </h1>

        <div className="flex justify-between text-white font-bold mb-8">
          <h1>Total Questions: {totalQuestions}</h1>
          <h1>Score: {score}/{totalQuestions}</h1>
        </div>

        <div className="text-center">

          {passed ? (
            <>
              <h1 className="text-6xl mb-4">🥳</h1>
              <h1 className="text-2xl text-green-400 font-bold">
                Congratulations! You Passed! 🎉
              </h1>
            </>
          ) : (
            <>
              <h1 className="text-6xl mb-4">😢</h1>
              <h1 className="text-2xl text-red-400 font-bold">
                Better Luck Next Time!
              </h1>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Result;
