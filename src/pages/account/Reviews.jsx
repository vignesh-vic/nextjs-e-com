import React, { useRef, useState } from "react";
import { IoMdClose, IoMdStar } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import RoundLoader from "@/components/ui/roundLoader";
import { toast } from "react-toastify";
import authRoute from "@/authentication/authRoute";
import { setNotify } from "@/slices/NotificationSlice";
import axiosHandler from "@/utils/axiosHandler";

function Reviews() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [title, setTitle] = useState("");
  const [images, setImages] = useState([]);
  const { user } = useSelector((state) => state?.userState);
  const router = useRouter();
  const { stockId } = router.query;
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  const dispatch = useDispatch();
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    setImages((prevImages) => [...prevImages, ...files]); // Append instead of replacing
  };

  
  const removeImage = (index) => {
    setImages((prevImages) => {
      const updatedImages = prevImages.filter((_, i) => i !== index);
      const dt = new DataTransfer();
      updatedImages.forEach((file) => dt.items.add(file));
      if (fileInputRef.current) {
        fileInputRef.current.files = dt.files; // Update input field
      }

      return updatedImages;
    });
  };

  const getRatingText = (rating) => {
    switch (rating) {
      case 1:
        return "Poor";
      case 2:
        return "Bad";
      case 3:
        return "Average";
      case 4:
        return "Good";
      case 5:
        return "Excellent";
      default:
        return "";
    }
  };

  const addRatting = async (e) => {
    e.preventDefault();
    const onlyNumbers = /^\d+$/; // Only numbers
    const onlySpecialChars = /^[^a-zA-Z0-9]+$/; // Only special chars

    if (!rating) {
      toast.warning("Please provide a rating and review!");
      return;
    }
    if (onlyNumbers.test(review) || onlySpecialChars.test(review)) {
      toast.warning("Review cannot only numbers or special characters!");
      return;
    }

    setIsLoading(true);
    const payLoadData = {
      userId: user.id,
      username: user.userName,
      userImg: user?.image,
      stockId: stockId,
      images: images,
      title: title,
      review: review,
      rating: rating,
    };

    let formData = new FormData();

    formData.append("userId", payLoadData.userId);
    formData.append("username", payLoadData.username);
    formData.append("userImg", payLoadData.userImg);
    formData.append("stockId", payLoadData.stockId);
    formData.append("title", payLoadData.title);
    formData.append("review", payLoadData.review);
    formData.append("rating", payLoadData.rating);
    formData.append("mobile", user.phone);

    if (Array.isArray(images)) {
      images.forEach((file) => formData.append("images", file));
    }

    try {
      
      const res = await axiosHandler.post(
        "https://zcom-node-server.onrender.com/zcom/rating",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res?.data.success == true) {
        toast.success("Your review has been submitted!");
    
        setRating(0);
        setReview("");
        setTitle("");
        setImages("");
      }
    } catch (error) {
      console.log("error at AddReviews", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div>
        <h2 className="py-4  mx-0 font-semibold text-2xl  p-4">
          Ratings & Reviews
        </h2>
        {isLoading ? (
          <RoundLoader />
        ) : (
          <div className="flex">
            <div className="w-[35%] border  mx-auto p-4  border-gray-400 my-4 rounded-sm">
              <h2 className="">Have you used this product?</h2>
              Your review should be about your experience with the product.
            </div>
            <form
              onSubmit={addRatting}
              className="w-[60%] mx-auto p-4 border border-gray-400 my-4 rounded-sm"
            >
              <h2 className=" font-bold mb-4">Rate this product</h2>
              <div className="flex mb-4">
                {[...Array(5)].map((_, index) => {
                  const ratingValue = index + 1;
                  return (
                    <label key={index}>
                      <input
                        type="radio"
                        value={ratingValue}
                        onClick={() => setRating(ratingValue)}
                        className="hidden"
                        required
                      />
                      <IoMdStar
                        className="cursor-pointer transition-colors"
                        color={
                          ratingValue <= (hover || rating)
                            ? "#ffc107"
                            : "#e4e5e9"
                        }
                        size={30}
                        onMouseEnter={() => setHover(ratingValue)}
                        onMouseLeave={() => setHover(0)}
                      />
                    </label>
                  );
                })}
                <span className="ml-2 text-lg font-medium text-orange-600">
                  {getRatingText(rating)}
                </span>
              </div>
              <input
                className="w-full p-2 border rounded mb-2"
                type="text"
                placeholder="Review title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="w-full p-2 border rounded mb-2"
                placeholder="Write your review..."
                rows="4"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                required
              />

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="mb-2 my-5"
                ref={fileInputRef} // Attach ref to input
              />
              <div className="flex flex-wrap gap-2">
                {images &&
                  images.map((image, index) => (
                    <div
                      key={index}
                      className="relative border border-slate-400 m-2 flex"
                    >
                      <img
                        src={URL.createObjectURL(image)}
                        alt="Review"
                        className="w-28 h-28 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
                      >
                        <IoMdClose size={16} />
                      </button>
                    </div>
                  ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-orange-500 w-auto text-white px-4 py-2 rounded "
                >
                  SUBMIT
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}

export default authRoute(Reviews);
