import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { useRouter } from "next/router";
import { BiSolidLike } from "react-icons/bi";
import { ImageUrl } from "@/utils/ImageUrl";
import { FiStar } from "react-icons/fi";
import RoundLoader from "../ui/roundLoader";
import axiosHandler from "@/utils/axiosHandler";

const Product_reviews = () => {
  const [reviewData, setReviewData] = useState({
    summary: "",
    image: "",
    review: "",
    rating: "",
  });

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviews, setReviews] = useState(null);
  const [reviewsCount, setReviewsCount] = useState(0);
  const [rating, setRating] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const limit = 3;

  const handleOpen = () => {
    setReviewOpen(!reviewOpen);
  };

  const router = useRouter();
  const { productId } = router.query;

  const handleSubmit = async () => {
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);

    let temp = {
      userId: localData?.id,
      username: localData?.userName,
      userImg: localData?.image,
      stockId: productId,
      images: reviewData?.image,
      title: reviewData?.summary,
      review: reviewData?.review,
      rating: reviewData?.rating,
    };

    let formData = new FormData();

    // Append each property of the `temp` object to the FormData
    formData.append("userId", temp.userId);
    formData.append("username", temp.username);
    formData.append("userImg", temp.userImg);
    formData.append("stockId", temp.stockId);

    formData.append("title", temp.title);
    formData.append("review", temp.review);
    formData.append("rating", rating);
    reviewData.image.map((val) => {
      formData.append("images", val);
    });

    try {
      let res = await axiosHandler.post(
        "https://zcom-node-server.onrender.com/zcom/rating",
        {
          formData,
        }
      );
      setData(res?.data?.data);
    } catch (err) {
      console.log("error: ", err);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setReviewData((prev) => ({
        ...prev,
        ["image"]: Array.from(e.target.files),
      }));
    } else {
      const { name, value } = e.target;
      setReviewData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const getReview = async (page) => {
    setLoading(true);
    try {
      const offset = page * limit || 4;

      let res = await axiosHandler.get(
        `/rating?stockId=${productId}&offset=${offset}`
      );
      setReviews(res.data?.data);
      setReviewsCount(res.data?.totalCount);
    } catch (error) {
      console.log("error at get Reviews", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReview();
  }, []);

  const formatData = (data) => {
    const date = new Date(data);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  const handleMoreReviews = async () => {
    setLoading(true);
    try {
      let res = await axiosHandler.get(
        `/rating?stockId=${productId}&offset=${0}&take=${1000}`
      );
      setReviews(res.data?.data);
    } catch (error) {
      console.log("error at get Reviews", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white  ">
      <div className="bg-white">
        <div className="sm:flex gap-x-14">
          <div className=" flex mb-5 ">
            <div className="flex-1 pt-10 pl-[8%] space-y-3 ">
              <div className="font-bold space-y-3">
                <p>Overall Rating</p>
                <p className="text-4xl sm:text-5xl md:text-6xl">4.5</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-x-0.5 text-black ">
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaStar className="text-orange-400" />
                  <FaRegStar className=" text-orange-400" />
                </div>
                <div>
                  <span className=" text-gray-400"> Based on 1256 reviews</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span>5</span>
                    <FaStar className="text-green-600" />
                  </div>

                  <div className="bg-slate-300 h-[10px] w-[200px] sm:w-[300px] border rounded-md">
                    <div
                      className={`bg-green-500 h-[10px] rounded-md ${"w-[80%]"}`}
                    ></div>
                  </div>
                  <div>
                    <span>80%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span>4</span>
                    <FaStar className="text-green-400" />
                  </div>

                  <div className="bg-slate-300 h-[10px] w-[200px] sm:w-[300px]  border rounded-md">
                    <div
                      className={`bg-green-300 h-[10px] rounded-md ${"w-[10%]"}`}
                    ></div>
                  </div>
                  <div>
                    <span>10%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span>3</span>
                    <FaStar className="text-yellow-300" />
                  </div>

                  <div className="bg-slate-300 h-[10px] w-[200px] sm:w-[300px]  border rounded-md">
                    <div
                      className={`bg-yellow-300 h-[10px] rounded-md ${"w-[7%]"}`}
                    ></div>
                  </div>
                  <div>
                    <span>7%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span>2</span>
                    <FaStar className="text-red-300" />
                  </div>

                  <div className="bg-slate-300 h-[10px] w-[200px] sm:w-[300px]  border rounded-md">
                    <div
                      className={`bg-red-300 h-[10px] rounded-md ${"w-[0%]"}`}
                    ></div>
                  </div>
                  <div>
                    <span>0%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span>1</span>
                    <FaStar className="text-red-500" />
                  </div>

                  <div className="bg-slate-300 h-[10px] w-[200px] sm:w-[300px]  border rounded-md">
                    <div
                      className={`bg-red-500 h-[10px] rounded-md ${"w-[3%]"}`}
                    ></div>
                  </div>
                  <div>
                    <span>3%</span>
                  </div>
                </div>

                {
                  <div className="border-2 hidden justify-between p-3 rounded-md border-black py-5 my-5">
                    <p> Select Stars</p>

                    <div className="space-y-2">
                      <label className="block">Summary</label>
                      <input
                        type="text"
                        className="border-[2px]  border-gray-400 rounded-md p-2 w-full"
                        name="summary"
                        value={reviewData.summary}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block"> Add Photos</label>
                      <input
                        type="file"
                        multiple
                        name="image"
                        className="border border-gray-400"
                        onChange={handleChange}
                      />

                      <div>
                        <div className="w-[100px] h-[90px] border-2 border-gray-400 rounded-md mb-3">
                          {/* <img src={reviewData.image ? URL.createObjectURL(reviewData.image[0]) : ""} className="p-2" /> */}
                        </div>

                        <div className="space-y-2">
                          <label className="block"> Write a Reivew</label>
                          <textarea
                            className="border-[2px]  border-gray-400 rounded-md p-2 h-[100px] w-full"
                            name="review"
                            value={reviewData.review}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="flex justify-center gap-x-10">
                        <button
                          onClick={handleSubmit}
                          className="bg-orange-400 px-8 py-3 text-white rounded-sm "
                        >
                          Submit
                        </button>
                        <button className="bg-gray-300 px-8 py-3 text-black rounded-sm">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>

          {/* right side */}
          <div
            className={`pl-10 md:pl-10 flex-1 border-l  border-gray-300 ${
              reviews?.length == 0 && !loading
                ? "flex justify-center items-center"
                : ""
            }`}
          >
            {reviews?.length == 0 && !loading && (
              <p className="text-center text-gray-500  py-5">
                <img src="/noReview.jpg" alt="review" className="h-56" />
                No reviews yet, Make a First Review
              </p>
            )}

            <div className="pt-5  ">
              {loading ? (
                <RoundLoader />
              ) : (
                <>
                  <div className="p-2 ">
                    {reviews?.length == 0 ||
                      (!loading && (
                        <div className="py-2 sm:flex gap-x-12 items-center justify-end mt-4">
                          <div className="flex gap-x-3 py-5 sm:py-0 items-center">
                            <div className="flex items-center gap-1">
                              <img src="/filter.png" height={20} width={20} />
                              <p className="font-semibold text-[15px] md:text-[18px]">
                                Filter
                              </p>
                            </div>
                            <select className="border-2 p-1 text-[12px] md:p-2  border-orange-200 rounded-md">
                              <option value=""> All Stars</option>
                            </select>
                          </div>
                          <div className="flex  gap-x-3 items-center text-[18px] ">
                            <div className="flex items-center">
                              <img src="/sort.png" height={20} width={20} />
                              <p className="font-semibold text-[15px] md:text-[18px] ">
                                Sort
                              </p>
                            </div>
                            <select className="border-2 p-1 md:p-2 text-[12px]  border-orange-200 rounded-md">
                              <option value=""> Recent Review</option>
                            </select>
                          </div>
                        </div>
                      ))}
                  </div>

                  {reviews &&
                    reviews?.length > 0 &&
                    reviews?.map((review, index) => (
                      <div
                        key={index}
                        className="space-y-3 overflow-y-auto m-2 "
                      >
                        <div className="pt-5 flex  gap-x-2  ">
                          <div className="bg-gray-300 h-10 w-10 flex items-center justify-center  rounded-full  ">
                            <p className="p-1">{review.username[0]}</p>
                          </div>
                          <div className=" mx-0">
                            <p>{review.username}</p>
                            <p className="text-gray-400 text-[12px]">
                              {formatData(review?.createdOn)}
                            </p>
                            <div className="flex pt-2 text-orange-400 gap-x-1">
                              {Array.from({ length: review.rating }).map(
                                (_, index) => (
                                  <FaStar key={index} size={15} className="" />
                                )
                              )}
                              {Array.from({ length: 5 - review.rating }).map(
                                (_, index) => (
                                  <FiStar
                                    color="orange"
                                    key={index}
                                    size={15}
                                  />
                                )
                              )}
                            </div>
                          </div>
                          <div></div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold text-[18px]">
                            {review.title}
                          </p>
                          <div className="flex gap-5">
                            {review?.productImg &&
                              review?.productImg?.map((img, i) => (
                                <div className="" key={i}>
                                  <img
                                    src={ImageUrl + img}
                                    className="rounded-sm w-24 h-24"
                                    alt="Product Image"
                                  />
                                </div>
                              ))}
                          </div>
                          <p className="max-w-[95%] text-[15px] font-medium">
                            {review.review}
                          </p>
                          <button className="px-2 text-lg text-gray-400">
                            <BiSolidLike />
                          </button>
                          {reviews.length !== index + 1 && (
                            <div className="border-b border-gray-400 pt-2  w-[85%] h-0.5"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  {reviews && reviews?.length == 4 && (
                    <>
                      <div className="flex justify-center items-center py-3">
                        <button
                          className="text-sm text-white bg-orange-400 py-1 rounded-md px-2 "
                          onClick={handleMoreReviews}
                        >
                          See {reviewsCount} reviews
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}

              <div className=" hidden justify-center pt-10 max-w-[80%] ">
                <button className=" flex  items-center border-2 border-orange-400 px-6 py-2 text-[15px] rounded-md gap-x-5">
                  View All Review
                  <img src="/arrow-down.png" className="w-5" alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Product_reviews;
