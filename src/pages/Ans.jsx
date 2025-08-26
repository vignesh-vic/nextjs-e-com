import React, { useEffect, useState } from "react";

const Ans = ({ item,selectedCategory}) => {
  if (!item) return null;

  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    // Reset open index when category changes
    setActiveIndex(null);
  }, [selectedCategory]);

  const toggleStatus = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };

  return (
    <div className="space-y-3">
      {item.length > 0 &&
        item.map((data, i) => (
          <div key={i}>
            <div
              className={`cursor-pointer py-4 flex justify-between items-center ${
                i !== item.length -1 ? "border-b" : ""
              } ${activeIndex === i ? "" : "border-black"}`}
              onClick={() => toggleStatus(i)}
            >
              <h1 className="mt-0">{data?.question}</h1>
              <img
                src={
                  activeIndex === i
                    ? "/homePageImages/arrowhead-up.jpg"
                    : "/homePageImages/arrow-down.jpg"
                }
                className="w-3 h-3 cursor-pointer"
                alt="toggle"
              />
            </div>
            <p
              className={`${
                activeIndex === i ? "block" : "hidden"
              } duration-500 bg-gray-100 p-5`}
            >
              {data.answer}
            </p>
          </div>
        ))}
    </div>
  );
};

export default Ans;
