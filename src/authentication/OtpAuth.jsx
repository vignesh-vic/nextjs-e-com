import { getUserInfo, loginApi } from '@/Api/Login';
import { verifyOtpApi } from '@/Api/OtpVerify';
import { setIsLogin, setIsModel, setIsOtpModel, setIsOtpPage } from '@/slices/authenticationSlice';
import { setUser } from '@/slices/UserSlice';
import React, { memo, useEffect, useRef, useState } from 'react'
import { ImCancelCircle } from "react-icons/im";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
// import { ToastContainer } from 'react-toastify';

const OtpAuth = ({ loginData, authData }) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [finalOtp, setFinalOtp] = useState('');
    const inputRefs = useRef([]);
    const { isOtpModel } = useSelector((state) => state?.authState);
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState(180);
    const [isResendVisible, setIsResendVisible] = useState(false);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
            return () => clearInterval(timer);
        } else {
            setIsResendVisible(true);
        }
    }, [timeLeft]);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
    };

    const handleResend = () => {
        setTimeLeft(180);
        setIsResendVisible(false);
    };
    if (!isOtpModel) return null;

    const handleChange = (value, index) => {
        const updatedOtp = [...otp];
        updatedOtp[index] = value;
        setOtp(updatedOtp);
        setFinalOtp(updatedOtp.join(''));

        if ((otp != undefined && value) && index < otp.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const OtpVerification = async (finalOtp) => {
        setLoading(true);

        try {
            const payload = { phone: loginData.phone, otp: finalOtp, requestid: authData.requestid, password: loginData.password }
            const resData = await loginApi(payload)            
            if (resData?.data?.status == true) {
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
            console.log('error at OtpApi', error);

        } finally {
            setLoading(false);

        }
        }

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
            dispatch(setIsOtpModel(false));

        }
    };

    // const topCenter = (otp) => {
    //     toast.info(`${otp}`, {
    //         position: 'top-center',
    //     });
    // };

    return (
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
                <div >
                    <div className='flex justify-center items-center '>
                        <div className=' flex p-3 rounded-xl bg-white '>
                            <div className=''>
                                <img
                                    src="/otp2.jpg"
                                    width={300}
                                    className="rounded-md h-80 w-66 "
                                />
                            </div>

                            <div className='flex space-y-2 items-center justify-center flex-col'>
                                <p className='flex justify-center py-5 text-[15px] font-bold '>OTP Verification</p>
                                <div>
                                    <p className='text-xs px-2 text-gray-500'> Enter the Code Sent To Given Mobile Number</p>
                                    <div className="flex p-3 gap-x-4 justify-around ">
                                        {otp?.map((_, index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                className="w-8 h-8 border rounded-sm text-center border-gray-600"
                                                maxLength={1}

                                                value={otp[index]}
                                                onKeyDown={(e) => handleKeyDown(e, index)}
                                                onChange={(e) => handleChange(e.target.value, index)}
                                                ref={(el) => (inputRefs.current[index] = el)} // Store ref for each input

                                            />
                                        ))}
                                    </div>
                                    <p className='flex text-xs text-gray-500 px-3  gap-1'>If you don’t get OTP?
                                        <div className="flex flex-col items-center space-y-4">
                                            {!isResendVisible ? (
                                                <p className=" font-semibold"> {formatTime(timeLeft)}s</p>
                                            ) : (
                                                <button
                                                    onClick={handleResend}
                                                    className="px-1  text-orange-500 "
                                                >
                                                    Resend OTP
                                                </button>
                                            )}
                                        </div>
                                    </p>
                                </div>
                                <div className='py-6 w-full'>
                                    <button className='bg-orange-500 w-full text-xs text-white font-semibold px-5  flex justify-center items-center rounded-sm h-9' onClick={() => { OtpVerification(finalOtp) }}>{loading ?
                                     (
                                        <div className="w-4 h-4 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        "Submit"
                                    )}</button>

                                </div>

                            </div>

                            <div onClick={() => {
                                dispatch(setIsOtpModel(false))
                                dispatch(setIsModel(true));
                                dispatch(setIsLogin(true));
                            }} className='cursor-pointer'>
                                <ImCancelCircle></ImCancelCircle>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <ToastContainer style={{ zIndex: 200 }} /> */}

        </div>
    )
}

export default memo(OtpAuth)
