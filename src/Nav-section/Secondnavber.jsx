import { getCartItems } from "@/Api/cartApi.jsx";
import Login from "@/authentication/Login";
import Register from "@/authentication/Register";
import {
  getCartSlice,
  isCartToggleLoad,
  resetCart,
} from "@/slices/cart/CartItemsSlice";
import { clearUser, setUser, storeUserAmount } from "@/slices/UserSlice";
import UserMenu from "@/userComponents/UserMenu";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSearchResults,
  resetSearch,
  setSearchQuery,
} from "@/slices/searchResult/SearchProducts";
import Navbar from "./Navbar";
import { CiSearch } from "react-icons/ci";
import { RiMenuFill } from "react-icons/ri";
import { GrClose } from "react-icons/gr";
import LocationFetcher from "@/components/homePage/LocationFetcher";
import { MdCancel } from "react-icons/md";
import RoundLoader from "@/components/ui/roundLoader";
import { getUserWalletApi } from "@/Api/WalletApi";
import "./animate.css";
import { CreateSearches } from "@/Api/SearchesRecord";
import Link from "next/link";
import { getNotifyApi } from "@/Api/getNotification";
import { setNotify, setUnreadCount } from "@/slices/NotificationSlice";
import { toast } from "react-toastify";

const Secondnavber = () => {
  const { cartItems } = useSelector((state) => state?.cartItemsState);
  const { isLogin, isModalOpen, isOtpPage } = useSelector(
    (state) => state?.authState
  );
  const { globalSearch, loading, error } = useSelector(
    (state) => state?.searchState
  );
  const [navToggle, setNavToggle] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useSelector((state) => state?.userState);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [pincode, setPincode] = useState("");
  const [location, setLocation] = useState({ city: "", state: "" });
  const [errors, setErrors] = useState("");
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [drop, setDrop] = useState([]);

  const placeholders = ["Phones", "Furniture", "Electronics"];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState("");
  const [isloading, setIsLoading] = useState(false)


  useEffect(() => {
    let charIndex = 0;
    let currentText = placeholders[placeholderIndex];
    const interval = setInterval(() => {
      setAnimatedPlaceholder(currentText.substring(0, charIndex + 1));
      charIndex++;

      if (charIndex === currentText.length) {
        setTimeout(() => {
          charIndex = 0;
          setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        }, 1000);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [placeholderIndex]);

  const getCartItemsApi = async () => {
    dispatch(isCartToggleLoad(true));
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    if (localData) {
      const res = await getCartItems(localData.id || null);
      if (res) {
        dispatch(getCartSlice(res?.data));
      }
      dispatch(isCartToggleLoad(false));
    } else {
      dispatch(isCartToggleLoad(false));
    }
  };

  const getTotalAmt = async () => {
    const res = await getUserWalletApi(user);
    dispatch(storeUserAmount(res?.totalAmount));
  };

  const getNotification = async () => {
    try {
      const res = await getNotifyApi()
      if (res?.data) {
        const filterData = res?.data.filter((data) => data?.isRead !== true)
        dispatch(setUnreadCount(filterData))

      }
    } catch (error) {
      console.log('error at getUnread count', error);
    }
  }


  useEffect(() => {
    if (cartItems.length == 0) {
      getCartItemsApi();
    }
    getTotalAmt();
  }, []);

  // Debounce logic
  useEffect(() => {
    if (!searchTerm) {
      setIsDropdownOpen(false);
      return;
    }
    const debounceTimer = setTimeout(() => {
      dispatch(setSearchQuery(searchTerm));
      dispatch(fetchSearchResults(searchTerm));

      setIsDropdownOpen(true);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, dispatch]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedData = localStorage.getItem("user");
      if (storedData) {
        dispatch(setUser(JSON.parse(storedData)));
      }
    }
    getNotification()
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePincodeChange = (e) => {
    setPincode(e.target.value);
  };

  const fetchLocation = async () => {
    try {
      setIsLoading(true)
      if (!pincode) {
        throw new Error("Please enter a valid pincode.");
      }

      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch location details.");
      }

      const data = await response.json();

      if (data[0].Status === "Error") {
        throw new Error("Invalid pincode. Please try again.");
      }

      setDrop(data[0].PostOffice);

      const city = data[0].PostOffice[0].District || "N/A";
      const state = data[0].PostOffice[0].Name || "N/A";

      setLocation({ city, state });
      sessionStorage.setItem("location", JSON.stringify({ city, state }));
      setErrors("");
    } catch (err) {
      setErrors(err.message);
      setLocation({ city: "", state: "" });
    } finally {
      setIsLoading(false)
    }
  };

  useEffect(() => {
    const storedLocation = JSON.parse(sessionStorage.getItem("location"));
    setLocation({ city: storedLocation?.city, state: storedLocation?.state });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const count = pincode.toString().length;
    if (count == 6) {
      fetchLocation();

    } else {
      toast.warning('enter valid pincode ')
    }
  };

  const toggleLocationPopup = () => {
    setShowLocationPopup(!showLocationPopup);
  };

  const handleSearchClick = (item) => {
    saveSearchRecord(item);
    router.push(`/product/${item?.id}?variantId=${item?.variants[0]?.id}`);
    setIsDropdownOpen(false);
    setSearchTerm("");
  };

  const saveSearchRecord = async (data) => {
    try {
      const payData = {
        stockId: data?.id,
        variantId: data?.variants[0]?.id,
        productName: data?.productName,
      };
      const res = await CreateSearches(payData);
    } catch (error) {
      console.log("error at CreateSearches ", error);
    }
  };

  const logoutConfirm = () => {
    setNavToggle(false);
    localStorage.removeItem("user");
    localStorage.removeItem("userProfileInfo");
    dispatch(clearUser());
    dispatch(resetCart());
    router.push("/");
  };

  return (
    <div className="w-full border-b z-30  sticky top-0 shadow-md bg-white">
      <div className="w-[92%] md:w-[97%]  pt-1 pb-2 mx-auto  sm:flex flex-wrap sm:flex-nowrap justify-between items-center">
        {/* Logo and Delivery Location */}
        <div className="flex justify-between  md:justify-start gap-2 md:gap-3 items-center md:mb-4 lg:mb-0 lg:gap-5">
          <div className="cursor-pointer" onClick={() => router.push("/")}>
            <img
              src="/aqpe.png"
              alt="Logo"
              className="lg:w-[80px] h-14 object-contain"
            />
          </div>
          <div className="hidden md:block mt-1">
            <h1 className="semiBold text-[15px] text-[#413f3f] font-bold">
              Delivery Location
            </h1>
            <div className="flex gap-x-2">
              <div className="text-gray-400">
                {showLocationPopup ? (
                  <span className="border-b border-gray-400">
                    <LocationFetcher />
                  </span>
                ) : null}
                {showLocationPopup ? (
                  <div
                    className="inset-0 fixed flex justify-center items-center bg-black bg-opacity-50 z-50 "
                    onClick={() => setShowLocationPopup(false)}
                  >
                    <div
                      className="w-[400px] h-[250px] bg-white text-black rounded-lg  "
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="text-center space-y-5">

                        <div className="flex items-center justify-center px-4   ">
                          <h1 className="text-lg font-bold p-3  text-center ">
                            Choose your location
                          </h1>

                        </div>
                        <p className="text-sm px-5 text-gray-400">
                          Select a delivery location to see product availability
                          and delivery options
                        </p>
                        <div className="gap-3 flex justify-center">
                          <input
                            type="text"
                            className="border-2  outline-none p-1"
                            value={pincode}
                            onChange={handlePincodeChange}
                            placeholder="Enter pincode"
                            maxLength={6}
                          />

                          <button
                            onClick={handleSubmit}
                            className="bg-orange-400 p-1 px-1 rounded-sm text-white"
                          >{
                              isloading ?

                                <div className="w-14 justify-center flex">
                                  <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                                </div>

                                :
                                <p className="text-sm"
                                >
                                  Change

                                </p>


                            }
                          </button>
                        </div>

                        {/* Dropdown for Locations */}
                        {drop && drop != undefined && drop.length > 0 ?
                          (
                            <select
                              name="location"
                              onChange={(e) => {
                                const [name, district] =
                                  e.target.value.split(",");
                                setLocation({ city: name, state: district });
                                sessionStorage.setItem(
                                  "location",
                                  JSON.stringify({ city: name, state: district })
                                );

                                toggleLocationPopup();
                              }}
                              className="border-2 p-2 px-7 border-gray-400 rounded-sm"
                            >
                              <option value="">Select Location</option>
                              {drop.map((val) => (
                                <option
                                  key={val.Name}
                                  value={`${val.Name},${val.District}`}
                                >
                                  {val.Name}, {val.District}
                                </option>
                              ))}
                            </select>
                          )
                          : <p className="px-0 text-orange-600 text-xs">
                            Enter pincode to choose location

                          </p>
                        }
                      </div>
                    </div>
                  </div>
                ) : (
                  <span>
                    {location.city && location.state ? (
                      <span className="border-b border-gray-400">
                        {location.city}, {location.state}
                      </span>
                    ) : (
                      <span className="border-b  border-gray-400">
                        <LocationFetcher />
                      </span>
                    )}
                  </span>
                )}
              </div>

              <button
                onClick={toggleLocationPopup}
                className="text-orange-300  font-semibold"
              >
                Change
              </button>
            </div>
            {errors && <p style={{ color: "red" }}>{error}</p>}
          </div>
          <button onClick={() => setNavToggle(!navToggle)}>
            <RiMenuFill className="sm:hidden  text-[25px] text-orange-600" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="w-full hidden md:block sm:w-[200px] lg:w-[500px] relative lg:mb-0 mt-1 ">
          <div className="relative mx-auto z-10 overflow-hidden rounded-xl shadow-md border p-[2px] w-full max-w-md">
            {/* Navbar Search Bar */}
            <div className="relative z-20 flex w-full h-[40px] items-center rounded-lg bg-white p-2">
              <input
                type="text"
                placeholder={`Search '${animatedPlaceholder}' `}
                className="w-full outline-none bg-transparent p-2 text-sm lg:text-base"
                onChange={(e) => {
                  setSearchTerm(e.target.value);

                  if (e.target.value.trim() === "") {
                    dispatch(resetSearch());
                  }
                }}
              />

              {/* Search Button */}
              <button className="p-2 text-gray-600 hover:text-orange-500 transition-all duration-300">
                <CiSearch className="text-[26px] font-semibold" />
              </button>
            </div>
          </div>

          {isDropdownOpen && globalSearch && (
            <div
              ref={dropdownRef}
              className="absolute bg-white text-black w-full rounded-xl mt-2 left-0 flex flex-col gap-2 max-h-[300px] lg:max-h-[400px] overflow-y-scroll [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:bg-gray-100
  [&::-webkit-scrollbar-thumb]:bg-gray-300
  dark:[&::-webkit-scrollbar-track]:bg-neutral-400
  dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400  shadow-lg "
              style={{ zIndex: 200 }}
            >
              {loading ? <RoundLoader /> : null}

              {globalSearch &&
                globalSearch?.map((item) => (
                  <span
                    className="text-black capitalize text-sm cursor-pointer py-2  px-2"
                    key={item.id}
                    onClick={() => handleSearchClick(item)}
                  >
                    {item?.productName.slice(0, 60)}
                  </span>
                ))}
              {!loading &&
                globalSearch != undefined &&
                globalSearch?.length === 0 && (
                  <p className="text-orange-400 text-sm text-center py-10">
                    Search Not Found
                  </p>
                )}
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-x-5  mt-1 ">
          <ul className="flex items-center text-black text-sm lg:text-base">
            <li
              className="flex relative items-center gap-2 cursor-pointer"
              onClick={() => router.push(`/cart/CartItems`)}
            >
              <img src="/bag-2.png" width={20} alt="Cart" />

              <span>Cart</span>
              {cartItems && cartItems?.length > 0 && (
                <span className="absolute -top-2 -left-4 animate-bounce bg-orange-400 rounded-full  px-2 py-1 flex justify-center items-center  h-6 w-6 text-white text-xs">
                  {cartItems.length}
                </span>
              )}
            </li>

          </ul>

          {/* User Menu */}
          <UserMenu />
          {isLogin ? <Login /> : <Register />}
        </div>
        {/* Cart and User Menu */}
        <div
          className={`sm:hidden fixed top-0 right-0 h-full bg-white shadow-lg z-50 transform ${navToggle ? "translate-x-0 w-[70%]" : "translate-x-full"
            } transition-transform duration-300 ease-in-out sm:relative flex-col lg:flex-row items-center gap-4 lg:gap-8 p-3`}
        >
          <GrClose
            className=" text-orange-500 cursor-pointer text-[25px] border p-1 rounded-md"
            onClick={() => setNavToggle(false)}
          />

          {/* Cart Section */}
          <ul className="flex gap-4 mt-4 pl-4 py-5 sm:m-0 items-center text-black text-sm lg:text-base">
            <li
              className="flex relative items-center gap-2 cursor-pointer"
              onClick={() => router.push(`/cart/CartItems`)}
            >
              <img src="/bag-2.png" width={20} alt="Cart" />
              <span>Cart</span>
              {cartItems && cartItems != undefined && cartItems?.length > 0 && (
                <span className="absolute -top-2 -left-4 py-1  h-6 w-6 bg-orange-400 rounded-full px-2 text-white text-xs">
                  {cartItems.length}
                </span>
              )}
            </li>

          </ul>
          <div className="flex flex-wrap">
            <ul className="flex  flex-col text-md  p-4 sm:p-0 sm:flex-row text-[#ffbd43] gap-5  flex-wrap font-semibold  ">
              <Link className="group" href={"/AboutUs"}>
                About US
                <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
              </Link>
              <Link href={"/ContactUs"} className="group">
                Contact
                <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
              </Link>
              <Link href={"/Faq"} className="group">
                FAQ{" "}
                <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
              </Link>
            </ul>
            <ul className="flex  flex-col text-md  p-4 sm:p-0 sm:flex-row text-[#ffbd43] gap-5  flex-wrap font-semibold  ">
              {user && (
                <Link href={"/account/orders"} className="group">
                  MyOrder{" "}
                  <div className="shadow-lg bg-gray-500 h-[2px] w-0 group-hover:w-full transition-all rounded-md duration-500"></div>
                </Link>
              )}
              <li className="flex items-center ">EN</li>
              <li className="flex items-center">INR</li>
            </ul>
          </div>

          <div className="space-y-10 mt-10">

            {user && (<UserMenu />)}

            {!user && (
              <p
                className="px-5 cursor-pointer text-blue-800 font-semibold"
                onClick={() => {
                  router.push("/login");
                  setNavToggle(false);
                }}
              >
                Sign in
              </p>
            )}
            {user && (
              <p
                className="px-5 cursor-pointer text-blue-800 font-semibold text-sm"
                onClick={logoutConfirm}
              >
                Logout
              </p>
            )}
          </div>
          {isLogin ? <Login /> : <Register />}

          {/* Navbar for Small Screens */}
          <div className="block sm:hidden">
            <Navbar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Secondnavber;
