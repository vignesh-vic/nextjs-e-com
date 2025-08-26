import React from "react";

const Drawer = ({ isOpen, onClose, children }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-40 "
          onClick={onClose}
        ></div>
      )}
      <div
        className={`fixed inset-y-0 z-50 right-0 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out bg-white sm:w-[35%] shadow-lg p-2`}
      >
        <div className="overflow-y-auto ">{children}</div>
      </div>
    </>
  );
};

export default Drawer;
