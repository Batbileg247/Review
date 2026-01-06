"use client";
import { useState } from "react";

export const Tour = () => {
  
  return (
    <div className="m-10 flex flex-col items-center">
      <h1 className="text-[39px] font-normal border-b-4 border-[#10b981]">Our Tours</h1>
      <div className="pt-8">
        <TourBox />
      </div>
    </div>
  );
};

const TourBox = () => {
  const [readMore, setReadMore] = useState(false);
   const [clear, setClear] = useState(tours);
    const clearList = () => {
      setClear([]);
    };
  return (
    <div className="h-fit w-88 rounded-sm overflow-hidden shadow-xl/20">
      <div className="flex flex-row-reverse w-88 h-80 bg-[url(/tourIMG/tour-1.jpeg)] bg-cover bg-center">
        <p className="text-white bg-[#10b981] p-2 h-fit">$1,995</p>
      </div>
      <div className="flex flex-col items-center pt-8 pb-8 pr-6 pl-6">
        <h1 className="text-xl mb-4 font-medium">
          Best of Paris in 7 Days Tour
        </h1>
        <div className="mb-5 w-76">
          <p className={`text-[#64748b] wrap-break-words text-xl ${readMore ? "" : "line-clamp-5"}`}>
          Paris is synonymous with the finest things that culture can offer —
          in art, fashion, food, literature, and ideas. On this tour, your
          Paris-savvy Rick Steves guide will immerse you in the very best of
          the City of Light: the masterpiece-packed Louvre and Orsay museums,
          resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and
          extravagant Palace of Versailles. You'll also enjoy guided
          neighborhood walks through the city's historic heart as well as
          quieter moments to slow down and savor the city's intimate cafés,
          colorful markets, and joie de vivre. Join us for the Best of Paris
          in 7 Days!
        </p>
        <button onClick={() => setReadMore(!readMore)} className="text-[#10b981] cursor-pointer font-medium">
          {readMore ? "Read Less" : "Read More"}
        </button>
        </div>
        <div>
        <button onClick={clearList} className="border-2 border-[#10b981] text-[#10b981] w-[320px] rounded-sm hover:bg-[#10b981] hover:text-white">Not Interested</button>
      </div>
      </div>
    </div>
  );
};
