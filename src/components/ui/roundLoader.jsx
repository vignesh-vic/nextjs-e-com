import React from "react";

const RoundLoader = () => {
  return (
    <div className="flex justify-center items-center h-[70vh] w-full">
      <div
        
        className="w-12 h-12 border-4 border-orange-500 border-solid rounded-full animate-spin "
        style={{
          borderTopColor: "transparent",
          animationTimingFunction: "linear",
          animationDuration: "1s",
        }}
      ></div>
    </div>
  );
};

export default RoundLoader;
