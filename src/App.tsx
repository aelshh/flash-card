import { useState } from "react";
import quizData from "./lib/data";
import Progress from "./components/Progress";
import FlashCard from "./components/FlashCard";

const App = () => {
  const [currentCard, setCurrentCard] = useState<number>(1);
  const progress = (currentCard / quizData.length) * 100;

  // console.log(quizData.length);
  // console.log(progress);

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center text-slate-800 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-indigo-50 via-slate-50 to-slate-100">
      <div className="  w-130">
        <h2 className="font-bold text-xl mb-4 font-comic text-[#1E293B]">
          FlashCards
        </h2>
        <div className="flex flex-col h-full shadow-2xl shadow-indigo-100">
          <div className="bg-white w-full">
            <Progress
              progress={progress}
              currentCard={currentCard}
              totalCards={quizData.length}
            />
          </div>
          <div>
            <FlashCard
              quizData={quizData}
              currentCard={currentCard}
              setCurrentCard={setCurrentCard}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
