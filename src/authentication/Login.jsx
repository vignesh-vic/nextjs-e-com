import { getUserInfo, loginApi } from "@/Api/Login";
import { setUser } from "@/slices/UserSlice";
import React, { useState } from "react";
import { ImCancelCircle } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { setIsModel, setIsOtpModel, setIsOtpPage } from "@/slices/authenticationSlice";
import { toast } from "react-toastify";
import "./login.css";
import { verifyOtpApi } from "@/Api/OtpVerify";
import OtpAuth from "./OtpAuth";
import Image from "next/image";

const Login = () => {
  const [loginData, setLoginData] = useState({
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({
    phone: "",
    password: "",
  });
  const [authData, setAuthData] = useState(null);
  const { isModalOpen } = useSelector((state) => state?.authState);
  const { isOtpPage } = useSelector((state) => state?.authState);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    const phoneRegex = /^[0-9]{10}$/;

    if (!loginData.phone) {
      newErrors.phone = "Please enter your phone number";
    }
    if (!loginData.password) {
      newErrors.password = "Please enter your password";
    }

    if (loginData.phone && !phoneRegex.test(loginData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  const handleAuth = async () => {
    
    if (!validateForm()) {
      return;
    }
    setLoading(true);

    try {
      const res = await verifyOtpApi(loginData.phone)
      if (res?.data?.status == true) {
        console.log(res?.data?.requestid,'id');
        setLoading(false);                                  
        setAuthData(res?.data)
        dispatch(setIsOtpModel(true));
        dispatch(setIsOtpPage(true))
      }

    } catch (error) {
      console.log("error at req Otp page", error);

    }finally{
      setLoading(false);

    }

  }


  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const resData = await loginApi({ ...loginData, requestid: requestid });

      if (resData?.success == true) {
        setLoading(false);
        const data = {
          id: resData?.data?.user_details?.user_id,
          userName: resData?.data?.user_details?.user_name,
          phone: resData?.data?.user_details?.user_mobile,
          ...resData?.data?.user_balance,
          session_token: resData?.data?.session_token,
          walletAmount: resData?.walletAmount,
        };
        localStorage.setItem("user", JSON.stringify(data));
        toast.success(resData?.message);
        dispatch(setUser(data));
        dispatch(setIsModel(false));
        getUserDetails(data);
      } else {
        toast.warning(resData?.message);
      }
    } catch (error) {
      console.log("error at loginAPi", error);
    } finally {
      setLoading(false);
    }
  };

  const getUserDetails = async (data) => {
    try {
      const res = await getUserInfo(data.session_token);
      localStorage.setItem("userProfileInfo", JSON.stringify(res?.data));
    } catch (error) {
      console.log("error at getUserInfo", error);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(setIsModel(false));

    }
  };

  if (!isModalOpen) return null;

  return (
    <>
      {
        isOtpPage ?
          <OtpAuth loginData={loginData} authData={authData} /> :
          <div
            style={{ zIndex: 100 }}
            className="fixed inset-0  flex items-center justify-center  bg-black bg-opacity-50 "
            role="dialog"
            aria-modal="true"
            onClick={handleOverlayClick}
          >
            <div
              className="relative rounded-lg shadow-xl max-w-[50%]  bg-white "
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className=" flex  px-2 rounded-md max-w-[100%]  py-2  relative  "
                style={{ height: "400px" }}
              >
                <div className="w-[50%]">
                  <img
                    src="/homePageImages/login2.png"
                    className="rounded-md h-full  w-full"
                    alt="loginImage"

                  />
                </div>
                <div
                  className="cursor-pointer absolute right-2"
                  onClick={() => {
                    dispatch(setIsModel(false));

                  }}
                >
                  <ImCancelCircle></ImCancelCircle>
                </div>
                <div className="flex-1 py-6 space-y-5 mt-8 items-center flex-col ">
                  <p className="flex justify-center text-[18px] font-bold ">Login</p>

                  <div>
                    <div className="pb-3">
                      <p className="flex  text-sm text-black px-3 gap-1">
                        Phone Number
                      </p>
                      <div className="flex px-3 gap-x-4">
                        <input
                          type="number"
                          className="w-full px-2 border text-base rounded-sm border-gray-500 no-spinner"
                          style={{ height: "33px" }}
                          name="phone"
                          onChange={handleChange}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs px-3" style={{ color: "red" }}>
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="pb-3">
                <p className="flex  text-sm text-black px-3 gap-1">Password</p>
                <div className="flex px-3 gap-x-4 ">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full px-2 border text-base rounded-sm border-gray-500 relative "
                    style={{ height: "33px" }}
                    name="password"
                    onChange={handleChange}
                  />
                </div>

                {errors.password && (
                  <p className="text-[12px] px-3" style={{ color: "red" }}>
                    {errors.password}
                  </p>
                )}
                <div className="flex px-3 py-2">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={showPassword}
                      onChange={() => setShowPassword((prev) => !prev)}
                      className="cursor-pointer"
                    />
                    Show Password
                  </label>
                </div>
              </div>
                    <div className="px-3 my-4 ">
                      <button
                        onClick={handleAuth}
                        className="bg-orange-400 w-full font-bold  flex justify-center items-center text-white text-sm rounded-sm h-9 "
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          "Request OTP"
                        )}
                      </button>
                    </div>
                    <div className="text-xs px-3">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      }
    </>

  );
};

export default Login;
