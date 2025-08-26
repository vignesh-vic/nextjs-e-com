// components/PopUpModel.js
import React from 'react';

const PopUpModel = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            style={{ zIndex: 100 }}
            className="fixed inset-0  flex items-center justify-center bg-black bg-opacity-50 "
            role="dialog"
            aria-modal="true"
            onClick={handleOverlayClick}
        >
            <div
                className="relative bg-white rounded-lg p-0 shadow-xl sm:w-[30%]  "
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
};

export default PopUpModel;
