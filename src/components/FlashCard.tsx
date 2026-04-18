import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";

interface FlashCardProps {
  quizData: {
    question: string;
    answer: string;
  }[];
  currentCard: number;
  setCurrentCard: React.Dispatch<React.SetStateAction<number>>;
}

const FlashCard = ({
  quizData,
  currentCard,
  setCurrentCard,
}: FlashCardProps) => {
  const [showAnswer, setShowAnswer] = useState(false);

  const revealAsnwer = () => {
    setShowAnswer(!showAnswer);
  };

  const nextCard = () => {
    setShowAnswer(false);
    if (currentCard < quizData.length) {
      setCurrentCard((value) => value + 1);
    } else {
      setCurrentCard(1);
    }
  };

  const prevCard = () => {
    setShowAnswer(false);
    if (currentCard > 1) {
      setCurrentCard((value) => value - 1);
    } else {
      setCurrentCard(quizData.length);
    }
  };
  return (
    <div className=" w-full rounded-xl border-2 bg-[#F8FAFC] border-gray-400 mt-3 p-1 perspective-[1000px]">
      <div
        className={`min-h-75 relative bg-black/15 rounded-md flex items-center justify-center p-20 ${showAnswer && "transform-[rotateY(180deg)]"} transition-all transform-3d duration-400 ease-in-out bg-white `}
      >
        <div className="backface-hidden ">
          <h1 className={`font-bold text-3xl font-comic text-slate-900 `}>
            {quizData[currentCard - 1].question}
          </h1>
        </div>

        <div className="absolute inset-0 transform-[rotateY(180deg)] rounded-md bg-indigo-600 backface-hidden flex items-center justify-center p-20  ">
          <h1 className={`font-bold text-3xl font-comic text-slate-200 `}>
            {quizData[currentCard - 1].answer}
          </h1>
        </div>
      </div>
      <div className="min-h-12 flex justify-between bg-white/80 mt-2 rounded-md p-3 items-center">
        <span
          className="font-comic text-neutral-700 text-md flex items-center gap-1 cursor-pointer group backdrop-blur-sm "
          onClick={prevCard}
        >
          <ArrowLeft
            size={15}
            className="font-comic group  text-sm flex hover:bg-slate-100 items-center gap-1 cursor-pointer text-slate-600"
          />{" "}
          Previous
        </span>
        <span
          onClick={revealAsnwer}
          className=" font-comic  text-indigo-600 cursor-pointer tracking-tight font-bold  "
        >
          {showAnswer ? "Show Question" : "Show Answer"}
        </span>
        <span
          className="font-comic group  text-sm flex hover:bg-slate-100 items-center gap-1 cursor-pointer text-slate-600"
          onClick={nextCard}
        >
          Next
          <ArrowRight
            size={15}
            className="text-neutral-700 group-hover:translate-x-1 transition-all ease-in-out duration-300"
          />
        </span>
      </div>
    </div>
  );
};

export default FlashCard;
