import { registerApi } from "@/Api/register";
import axiosHandler from "@/utils/axiosHandler";
import React, { useState } from "react";
import { ImCancelCircle } from "react-icons/im";
import OtpAuth from "./OtpAuth";
// import { ToastContainer, toast } from 'react-toastify';

import { useDispatch, useSelector } from "react-redux";
import { setIsLogin, setIsModel, setIsOtpPage, setIsOtpModel } from "@/slices/authenticationSlice";


const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    cc: "+91",
    phone: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    password: "",
    email: "",
  });

  // const [isOtpPage, setIsOtpPage] = useState(false)
  const { isModalOpen, isOtpPage, isLogin } = useSelector((state) => state?.authState);
  const dispatch = useDispatch()

  if (!isModalOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      try {
        const response = await registerApi(formData);
        if (response.success) {
          dispatch(setIsOtpPage(true))
          dispatch(setIsOtpModel(true))
          alert(response.message)

        }
      } catch (error) {
        console.log('error at RegisterApi', error);

      }

    } else {
      console.log("Validation errors:", errors);
    }
  };

  const validateForm = () => {
    const errorMessages = {
      name: /^[a-zA-Z\s]{2,30}$/.test(formData.name)
        ? ""
        : "Enter 2-30 letters only.",
      phone: /^\d{10}$/.test(formData.phone)
        ? ""
        : "Enter a valid 10-digit number.",
      password:
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@!#$%^&*(),.?":{}|<>]{6,}$/.test(
          formData.password
        )
          ? ""
          : "Min 6 chars, include letters & numbers.",
      email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        formData.email
      )
        ? ""
        : "Enter a valid email address.",
    };
    setErrors(errorMessages);
    return !Object.values(errorMessages).some((error) => error);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(setIsModel(false));
    }
  };

  // const topCenter = (otp) => {
  //   toast.info(`Hey 👋 your Otp is  ${otp}`, {
  //     position: 'top-center',
  //   });
  // };

  // console.log(isOtpModel, 'pageotp');


  return (
    <div>
      {
        isOtpPage ?
          <OtpAuth phone={formData.phone}
          //  setIsLogin={setIsLogin} isOpen={isOpen} onClose={onClose} setIsOtpPage={setIsOtpPage} 
          />
          :
          <div
            style={{ zIndex: 100 }}
            className="fixed inset-0  flex items-center justify-center  bg-black bg-opacity-50 "
            role="dialog"
            aria-modal="true"
            onClick={handleOverlayClick}
          >
            <div
              className="relative bg-white rounded-lg p-0 shadow-xl max-w-[50%]  "
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className=" flex justify-center rounded-xl  py-2 px-2 bg-white ">
                  <div>
                    <img
                      style={{ objectFit: "cover", height: "450px" }}
                      src="/homePageImages/login.jpg"
                      width={400}
                      className="rounded-md "
                    />
                  </div>

                  <div className="flex pt-1 items-center flex-col justify-between">
                    <p className="flex justify-center text-[15px] font-bold ">
                      SIGNUP
                    </p>

                    <div>
                      <div className="pb-3">
                        <p className=" text-xs px-3 text-black">Name</p>
                        <div className="flex px-3 gap-x-4 ">
                          <input
                            type="text"
                            className="w-full border px-1 text-base rounded-sm border-gray-500"
                            style={{ height: "33px" }}
                            value={formData.name}
                            name="name"
                            onChange={handleChange}
                          />
                        </div>
                        {errors.name && (
                          <p className="text-[10px] px-3" style={{ color: "red" }}>
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="pb-3">
                        <p className="flex text-xs text-black px-3 ">Phone Numuber</p>
                        <div className="flex px-3 gap-x-4 ">
                          <input
                            type="text"
                            className="w-1 px-1 border text-base rounded-sm border-gray-500 mr-2"
                            style={{ height: "30px", width: "20%" }}
                            value={formData.cc}
                            name="cc"
                            onChange={handleChange}
                            placeholder="+91"
                          />

                          <input
                            type="text"
                            className="w-full px-1 border text-base rounded-sm border-gray-500"
                            style={{ height: "30px" }}
                            value={formData.phone}
                            name="phone"
                            onChange={handleChange}
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-[10px] px-3" style={{ color: "red" }}>
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="pb-3">
                        <p className="flex  text-xs text-black px-3 gap-1">Email</p>
                        <div className="flex px-3 gap-x-4">
                          <input
                            type="text"
                            className="w-full px-1 border text-base rounded-sm border-gray-500"
                            style={{ height: "30px" }}
                            value={formData.email}
                            name="email"
                            onChange={handleChange}
                          />
                        </div>
                        {errors.email && (
                          <p className="text-[10px] px-3" style={{ color: "red" }}>
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div className="pb-3">
                        <p className="flex  text-xs text-black px-3 gap-1">
                          Password
                        </p>
                        <div className="flex px-3 gap-x-4">
                          <input
                            type="text"
                            className="w-full px-1 border text-base rounded-sm border-gray-500"
                            style={{ height: "30px" }}
                            value={formData.password}
                            name="password"
                            onChange={handleChange}
                          />
                        </div>
                        {errors.password && (
                          <p className="text-[10px] px-3" style={{ color: "red" }}>
                            {errors.password}
                          </p>
                        )}
                      </div>
                      <div className="text-xs px-3">
                        <p>To verify your number, we will send you a text message</p>
                      </div>
                    </div>

                    <div className="">
                      <button
                        className="bg-orange-400 px-10 text-white text-sm rounded-sm h-9"
                        onClick={handleSubmit}
                      >
                        Submit
                      </button>
                    </div>

                    <div className="text-xs">
                      <p>
                        You already have an account ?{" "}
                        <span
                          className="cursor-pointer"
                          style={{ color: "orange" }}
                          onClick={() => {
                            dispatch(setIsLogin(true));;
                          }}
                        >
                          Login
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="cursor-pointer" onClick={() => { dispatch(setIsModel(false)); }}>
                    <ImCancelCircle></ImCancelCircle>
                  </div>
                </div>
              </div>

            </div>
          </div>
      }

      {/* <ToastContainer style={{ zIndex: 600 }} /> */}

    </div>


  );
};

export default Register;
