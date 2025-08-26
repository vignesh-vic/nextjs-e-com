import { loginApi } from "@/Api/Login";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { setUser } from "@/slices/UserSlice";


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
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const router = useRouter();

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

    const handleLogin = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            const resData = await loginApi(loginData);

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
                getUserDetails(data);
                router.push('/')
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

      const logoutConfirm = () => {
        setIsOpen(false); // Close modal after confirmation
        localStorage.removeItem("user");
        localStorage.removeItem("userProfileInfo");
        dispatch(clearUser());
        dispatch(resetCart());
        router.push("/");
      };
    

    return (
        <div>
            <div
                className=" flex  px-2 rounded-md max-w-[100%]  py-2  relative  "
                style={{ height: "400px" }}
            >
                <div className="flex-1 py-2 space-y-2 mt-2 items-center flex-col ">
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
                            <div className="px-3 my-4 ">
                                <button
                                    onClick={handleLogin}
                                    className="bg-orange-400 w-full font-bold  flex justify-center items-center text-white text-sm rounded-sm h-9 "
                                >
                                    {loading ? (
                                        <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        "Login"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
