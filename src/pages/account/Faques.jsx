import React, { useEffect, useState } from "react";
import Sidenavleft from "./Sidenavleft";
import authRoute from "@/authentication/authRoute";
import { faqs } from "@/Api/Faqs";
import RoundLoader from "@/components/ui/roundLoader";
import { ImageUrl } from "@/utils/ImageUrl";
import Ans from "../Ans";

const Faq = () => {
 const [selectedCategory, setSelectedCategory] = useState(0);
  const [faqData, setFaqData] = useState([]);
  const [loading,setLoading]=useState(false);

  const getFaq = async () => {
    try {
      setLoading(true)
      const res = await faqs(); // already JSON
      const data = res?.data;

      if (data) {
        setFaqData(data);
      }
    } catch (error) {
      console.log("Error fetching FAQs:", error);
    }
    finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    getFaq();
  }, []);

  const handleCategoryClick = (index) => {
    setSelectedCategory(index);
  };
  return (
    <>
      <div className="flex  bg-gray-100  gap-2 xl:p-5 ">
        <Sidenavleft/>
        <div className="flex-1    xl:px-0 py-0">
        <div className="flex py-5 xl:py-3 gap-x-0">
            <div className="container mx-auto sm:px-6 lg:px-8">
              <div className="flex flex-row md:flex-col py-5 gap-x-10 gap-y-6">
                <div className="flex-1">
                  <div className="bg-white p-10 space-y-5 shadow-md rounded-lg md:p-3">
                    <div className="flex overflow-x-auto w-full justify-between gap-x-4 gap-y-6">
                      {
                        loading ? <RoundLoader /> :

                          faqData?.length > 0 &&
                          faqData?.map((val, i) => (
                            <div
                              key={i}
                              onClick={() => handleCategoryClick(i)}
                              className="flex flex-col items-center w-[30%] space-y-3 cursor-pointer"
                            >
                              <div
                                className={`${selectedCategory === i
                                    ? "border-2 p-2 md:px-5 md:py-4 border-black rounded-3xl"
                                    : ""
                                  }`}
                              >
                                <img
                                  src={ImageUrl + val.image}
                                  className="w-16 sm:w-20"
                                  alt={val.category}
                                />
                              </div>
                              <p
                                className={`${selectedCategory === i
                                    ? "font-bold text-black"
                                    : "text-gray-600"
                                  } text-center`}
                              >
                                {val.category}
                              </p>
                            </div>
                          ))}

                    </div>

                    <div>
                      {faqData.length > 0 && (
                        <Ans
                          selectedCategory={selectedCategory}
                          item={faqData[selectedCategory]?.zcom_faq}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default authRoute(Faq);
