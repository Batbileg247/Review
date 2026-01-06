"use client";
import { useState } from "react";
const birthday = [
  {
    id: 1,
    name: "Bataa",
    image: 'https://picsum.photos/id/1/200/200',
    age: 999,
  },
  {
    id: 2,
    name: "Boldoo",
    image: "https://picsum.photos/id/2/200/200",
    age: 1,
  },
  {
    id: 3,
    name: "Danne",
    image: "https://picsum.photos/id/3/200/200",
    age: 19,
  },
  {
    id: 4,
    name: "Chinba",
    image: "https://picsum.photos/id/4/200/200",
    age: 19,
  },
  {
    id: 5,
    name: "Oogii",
    image: "https://picsum.photos/id/5/200/200",
    age: 19,
  },
];

export const BirthdayList = () => {
  const [birthdayList, setBirthdayList] = useState(birthday);
  const clearList = () => {
    setBirthdayList([]);
  };

  return (
    <div className="p-10 bg-white">
      <h1 className="text-3xl font-semibold mb-8">
        {birthdayList.length} Birthday Today
      </h1>
      <div className="flex flex-col justify-between items-center bg-pink-300 p-4">
        {birthdayList.map(({ id, name, age, img }) => (
          <div key={id} >
            <h2>{name}</h2>
            <p>{age} years old</p>
            <img src={img} alt={id} />
          </div>
        ))}
      </div>
      <button
        onClick={clearList}
        className="bg-pink-300 text-white w-full p-3 font-semibold text-xl cursor-pointer"
      >
        Clear All
      </button>
    </div>
  );
};
