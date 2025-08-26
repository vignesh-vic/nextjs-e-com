import React, { useState } from "react";

const Ans = ({ item, len, index }) => {
  const [status, setSatus] = useState(false);
  return (
    <div className="space-y-3 ">
      <div 
        className={`${
          status ? "" : `${len == index + 1 ? "" : "border-b"}`
        } border-black pb-3 flex justify-between items-center`}
      >
        <h1 className="mt-3">{item?.Ques}</h1>
        {status ? (
          <img
            src="/arrowhead-up.png"
            onClick={() => setSatus(!status)}
            className="w-3 h-3 "
            alt=""
          />
        ) : (
          <img 
            src="/arrow-down.png"
            onClick={() => setSatus(!status)}
            className="w-3 h-3"
            alt=""
          />
        )}
      </div>
      <p
        className={`${
          status ? "block" : "hidden"
        } duration-500 bg-gray-100 p-5 `}
      >
        {item?.ans}
      </p>
    </div>
  );
};

export default Ans;
