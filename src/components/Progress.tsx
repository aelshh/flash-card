const Progress = ({
  progress,
  currentCard,
  totalCards,
}: {
  progress: number;
  currentCard: number;
  totalCards: number;
}) => {
  return (
    <div className="flex border-2 border-neutral-400 rounded-xl bg-white gap-0 items-center">
      <div className="flex-1 flex  h-10 rounded-xl p-1   ">
        <div
          style={{ width: `${progress}%` }}
          className=" h-full bg-indigo-500 flex justify-end items-center text-white rounded-md transition-all ease-in-out duration-300 p-1"
        >
          <span className="text-xs  font-semibold">
            {Math.floor(progress)}%
          </span>
        </div>
        <div
          style={{ width: `${100 - progress}%` }}
          className="flex itmes-center justify-between "
        ></div>
      </div>
      <span className="justify-self-end text-slate-500 flex items-center justify-center mr-2 ml-2">{`${currentCard}/${totalCards}`}</span>
    </div>
  );
};

export default Progress;
