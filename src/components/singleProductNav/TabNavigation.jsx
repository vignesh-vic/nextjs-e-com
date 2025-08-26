import React, { useState } from "react";
import Description from "./Description";
import { Highlights } from "./Highlights";
import Product_reviews from "./Review";
import Specifications from "./Specifications";


const TabNavigation = ({ variants }) => {
    const [activeTab, setActiveTab] = useState("Description");

    const tabs = [
        { name: "Description", id: "Description" },
        { name: "Highlights", id: "Highlights" },
        { name: "Specifications", id: "Specifications" },
        { name: "Reviews", id: "Reviews" },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "Description":
                return <Description variants={variants} />;
            case "Highlights":
                return <Highlights variants={variants} />;
            case "Specifications":
                return (
                    <Specifications variants={variants} />
                );
            case "Reviews":
                return <div className=""><Product_reviews /></div>;
            default:
                return null;
        }
    };

    return (
        <div className="w-full  mx-auto">
            {/* Tabs */}
            <div className="flex border-b ">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`text-[11px] md:text-[20px]  px-4 py-2  ${activeTab === tab.id
                            ? "border-b-2  border-black "
                            : "text-gray-500"
                            } hover:text-orange-500 flex `}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="mt-4 border rounded-md shadow-md w-[90vw] ">{renderContent()}</div>
        </div>
    );
};

export default TabNavigation;
