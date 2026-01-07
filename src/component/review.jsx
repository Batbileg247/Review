export const Review = ({ name, job, text, handleNext, img, handlePrev, random }) => {
  return (
    <div className="w-138 p-6 shadow-2xl mb-6 mx-auto">
      <div className="flex flex-col items-center text-center">
        <img
          className="h-35 w-35 rounded-full shadow-[5px_-4px_0px_1px_#645cff]"
          src={img}
        />
        <h1 className="text-2xl">{name}</h1>
        <h2 className="text-lg text-[#645cff]">{job}</h2>
        <p className="text-lg">{text}</p>
        <div className="text-2xl text-[#3c3799] font-bold flex gap-5 mb-2">
          <button onClick={handlePrev}>{"<"}</button>
          <button onClick={handleNext}>{">"}</button>
        </div>
        <button onClick={random} className="bg-[#c1beff] hover:bg-[#645cff] text-[#645cff] hover:text-[#c1beff] w-25 g-1 rounded-md text-ms">
          Surprise Me
        </button>
      </div>
    </div>
  );
};
