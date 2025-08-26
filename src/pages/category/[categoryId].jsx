import { TbCategoryFilled } from "react-icons/tb";
import { FaStar } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getSingleCategories } from "@/Api/SingleCategory";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "@/slices/cart/CartItemsSlice";
import { setIsLogin, setIsModel } from "@/slices/authenticationSlice";
import { ImageUrl } from "@/utils/ImageUrl";
import RoundLoader from "@/components/ui/roundLoader";
import { subCategory } from "@/Api/category";
import Slider from "rc-slider";
import "rc-slider/assets/index.css"; // Default rc-slider styles
import axiosHandler from "@/utils/axiosHandler";
import { addWishList } from "@/Api/WhishListApi";
import "../../components/homePage/heartAni.css";
import "./pagination.css";
import ReactPaginate from "react-paginate";
import ProductCard from "@/layouts/ProductCard";
import { addtoCartApi } from "@/Api/cartApi";

let paramFilter = {};

function viewCategory() {
  const [categoryProduct, setCategoryProduct] = useState(null);
  const [subcategoryData, setSubcategoryData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [range, setRange] = useState([0, 50000]);
  const ratings = [4, 3, 2, 1];
  const discounts = [10, 25, 50, 75];
  const { cartItems } = useSelector((state) => state?.cartItemsState);
  const dispatch = useDispatch();
  const router = useRouter();
  const { categoryId, subcategoryId } = router.query;
  const [qty, setQty] = useState("1");
  const { user } = useSelector((state) => state?.userState);
  const [cartLoading, setcartLoading] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const limit = 5;

  const getViewCategoryApi = async (id) => {
    try {
      const resData = await getSingleCategories(id, user);
      setCategoryProduct(resData?.data);
    } catch (error) {
      console.log("error at getViewCategoryApi", error);
    }
  };

  const getSubCategory = async (id) => {
    try {
      setIsLoading(true);
      const resData = await subCategory(id);
      setSubcategoryData(resData?.data);
    } catch (error) {
      console.log("error at getSubCategoryApi", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (subcategoryData?.length > 0) {
      handleFilterChange("subcategoryId", subcategoryId, currentPage);
    }
  }, [subcategoryId, subcategoryData, currentPage]);

  useEffect(() => {
    if (categoryId) {
      getSubCategory(categoryId);
    }
  }, [categoryId]);

  const isProductInCart = (productId) => {
    return cartItems?.some((item) => item?.variantId === productId);
  };

  const handleAddToCart = async (data) => {
    setcartLoading(data?.variants[0]?.id);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    const userData = localStorage.getItem("userProfileInfo");
    const userInfo = JSON.parse(userData);
    if (localData && userInfo) {
      try {
        const cartData = {
          id: data.id,
          variantId: data.variants[0].id,
          stockId: data.id,
          qty,
          vendorId: data.vendorId,
          email: userInfo.email_id,
          couponCode: data.coupon,
        };
        const res = await addtoCartApi(localData, cartData);
        if (res?.success === true) {
          dispatch(addTocart(res?.data[0]));
        }
      } catch (error) {
        console.log("error at AddTocart", error);
      } finally {
        setcartLoading(null);
      }
    } else {
      // dispatch(setIsLogin(true))
      dispatch(setIsModel(true));
      dispatch(setIsLogin(true));
      // setModalOpen(true)
      setcartLoading(null);
    }
  };

  const handleRangeChange = async (value) => {
    setRange(value);
  };

  const customSliderStyles = {
    trackStyle: [
      { backgroundColor: "orange", borderRadius: "10px", height: "5px" },
    ],
    handleStyle: [
      {
        borderColor: "white",
        backgroundColor: "orange",
        borderRadius: "50%",
        boxShadow: "none",
      },
      {
        borderColor: "white",
        backgroundColor: "orange",
        borderRadius: "50%",
        boxShadow: "none",
      },
    ],

    activeDotStyle: { borderColor: "orange" },
  };

  const handleFilterChange = async (key, value, page) => {
    if (key && value) {
      if (paramFilter[key] === value) {
        const { [key]: _, ...updatedFilter } = paramFilter;
        paramFilter = updatedFilter;
      } else {
        paramFilter = { ...paramFilter, [key]: value };
      }
      if (subcategoryId) {
        paramFilter = { ...paramFilter, [key]: value };
      }
    }
    try {
      const offset = page * limit || 0;
      setIsLoading(true);
      const params = new URLSearchParams(paramFilter).toString();
      const res = await axiosHandler.get(
        `all_product?categoryId=${categoryId}&offset=${offset}&${params}`
      );
      if (res.data.data) {
        setCategoryProduct(res.data.data);
        setPageCount(5);
      }
    } catch (error) {
      console.log("error at rating filter ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeComplete = async (value) => {
    paramFilter = { ...paramFilter, startPrice: value[0], endPrice: value[1] };
    handleFilterChange();
  };

  const toggleLiked = async (product) => {
    if (!user) {
      dispatch(setIsModel(true));
      dispatch(setIsLogin(true));
      return;
    }
    try {
      if (user) {
        setCategoryProduct((prevProducts) =>
          prevProducts.map((data) =>
            data.id === product.id
              ? { ...data, isWishlist: !data.isWishlist }
              : data
          )
        );
        const newIsWishlist = !product.isWishlist;
        const data = {
          id: user.id,
          stockId: product.id,
          isWishlist: newIsWishlist,
        };
        await addWishList(data);
      }
    } catch (error) {
      console.log("error at whishList", error);
    }
  };

  const handlePageClick = (data) => {
    setCurrentPage(data.selected); // Update the page state
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className=" mx-5 mt-5">
        <div>
          <h1 className="flex items-center gap-3  pl-5 font-bold">
            <TbCategoryFilled className="text-[25px]" />
            All Categories
          </h1>

          <div className="flex ">
            <div>
              <div className="m-2 pt-2 p-4 border rounded border-gray-400 text-[14px] w-[190px] font-sans max-h-[100%]">
                <h2 className="font-semibold ">Category</h2>
                <ul className="ml-2 ">
                  {isLoading ? (
                    <div>
                      <div className="space-y-2 mt-3 ">
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                      </div>
                    </div>
                  ) : (
                    subcategoryData &&
                    subcategoryData?.length > 0 &&
                    subcategoryData?.map((data, i) => (
                      <li className="py-1 " key={data.id}>
                        <label className="flex cursor-pointer group items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={paramFilter.subcategoryId == data.id}
                            onChange={() => {
                              handleFilterChange("subcategoryId", data.id);
                            }}
                            className="cursor-pointer"
                          />
                          <span className="group-hover:text-orange-500">
                            {data.subCategory}
                          </span>
                        </label>
                      </li>
                    ))
                  )}
                </ul>

                <div>
                  <h2 className="font-semibold mt-3">Price</h2>
                  <p className="flex justify-between">
                    <span>Rs.{range[0]}</span>-<span>Rs.{range[1]}</span>
                  </p>

                  <Slider
                    min={0}
                    max={50000}
                    range
                    value={range}
                    onChange={handleRangeChange}
                    onChangeComplete={handleChangeComplete}
                    className="w-full  "
                    step={500}
                    {...customSliderStyles}
                  />
                </div>
                <h2 className="font-semibold mt-4 ">Customer Review</h2>
                <ul className="ml-2  ">
                  {isLoading ? (
                    <div>
                      <div className="space-y-2 mt-3 ">
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                      </div>
                    </div>
                  ) : (
                    ratings.map((rating) => (
                      <li key={rating} className="py-1 flex items-center">
                        <input
                          type="checkbox"
                          checked={paramFilter.rating === rating}
                          onChange={() => handleFilterChange("rating", rating)}
                        />
                        {[...Array(5)].map((_, index) =>
                          index < rating ? (
                            <FaStar
                              key={index}
                              className="text-[orange] ml-1"
                            />
                          ) : (
                            <CiStar
                              key={index}
                              className="text-orange-400"
                              size={18}
                            />
                          )
                        )}
                        {rating == 4 && "& Up"}
                      </li>
                    ))
                  )}
                </ul>
                <ul className="ml-2 ">
                  <li className="py-1"></li>
                </ul>

                <h2 className="font-semibold mt-2">Discount</h2>
                <ul className="ml-2 ">
                  {isLoading ? (
                    <div>
                      <div className="space-y-2 mt-3 ">
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                        <div className="bg-gray-100 animate-pulse  h-3 rounded-md"></div>
                      </div>
                    </div>
                  ) : (
                    discounts.map((discount, index) => (
                      <li key={index} className="py-1">
                        <input
                          type="checkbox"
                          checked={paramFilter.discount === discount}
                          onChange={() =>
                            handleFilterChange("discount", discount)
                          }
                        />{" "}
                        {discount}% Off and Below
                      </li>
                    ))
                  )}
                </ul>

                <h2 className="font-semibold mt-2">Discount</h2>
                <ul className="ml-2 ">
                  <li className="py-1">
                    <input
                      type="Checkbox"
                      checked={paramFilter.stockUpdate === "out_of_stock"}
                      onChange={() =>
                        handleFilterChange("stockUpdate", "out_of_stock")
                      }
                    />{" "}
                    Include Out of Stock
                  </li>
                </ul>
              </div>
            </div>
            {/* filtered category */}
            {categoryProduct ? (
              <div className=" mx-5 justify-between  flex-1">
                {isLoading ? (
                  <RoundLoader />
                ) : (
                  <div className="grid  gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mx-5 mb-5">
                    {categoryProduct &&
                      categoryProduct != undefined &&
                      categoryProduct?.length > 0 &&
                      categoryProduct?.map((product, index) => {
                        return (
                          <ProductCard
                            key={index}
                            products={product}
                            toggleLiked={toggleLiked}
                            isProductInCart={isProductInCart}
                            handleAddToCart={handleAddToCart}
                            cartLoading={cartLoading}
                            ImageUrl={ImageUrl}
                          />
                        );
                      })}
                  </div>
                )}

                {!isLoading &&
                  categoryProduct &&
                  categoryProduct?.length === 0 && (
                    <>
                      <div className="flex justify-center items-center">
                        <p className="text-center">
                          <img src="/noProduct.jpg" className="h-56" />
                          No Product To Show
                        </p>
                      </div>
                    </>
                  )}
              </div>
            ) : (
              <RoundLoader />
            )}
          </div>

          <div className="py-5">
            <ReactPaginate
              previousLabel={"← Prev"}
              nextLabel={"Next →"}
              breakLabel={"..."}
              pageCount={pageCount}
              marginPagesDisplayed={1}
              pageRangeDisplayed={1}
              onPageChange={handlePageClick}
              containerClassName={"pagination justify-content-center mt-4"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousClassName={"page-item"}
              previousLinkClassName={"page-link"}
              nextClassName={"page-item"}
              nextLinkClassName={"page-link"}
              breakClassName={"page-item"}
              breakLinkClassName={"page-link"}
              activeClassName={"active"}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default viewCategory;
