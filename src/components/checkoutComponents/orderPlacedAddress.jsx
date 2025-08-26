import { checkAvailabeLocation } from '@/Api/checkService';
import { addUserAddress } from '@/slices/AddressSlice';
import axiosHandler from '@/utils/axiosHandler';
import React, { memo } from 'react'
import { AiOutlineCloseCircle } from 'react-icons/ai';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const OrderPlacedAddress = 
    memo(({ editId,
    setIsLoading,
    setSelectedAddress,
    toggleDrawer,
    addressData={},
    setAddressData,
    validationErrors,
    setValidationErrors,
    editAddress
}) => {
    
    const { user, userAmount } = useSelector((state) => state?.userState);
    

    const dispatch = useDispatch()


    const handleChange = (e) => {
        const { name, value } = e.target;

        setAddressData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setValidationErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };


    const handleSubmit = async () => {
        let errors = {};
        if (!addressData?.fullName) {
            errors.fullName = "Full Name is required";
        }
        if (!/^\d{10}$/.test(addressData?.phoneNumber)) {
            errors.phoneNumber = "Enter a valid 10-digit phone number";
        }
        if (!addressData?.street) {
            errors.street = "Street is required";
        }
        if (!addressData?.city) {
            errors.city = "City is required";
        }
        if (!addressData?.state) {
            errors.state = "State is required";
        }
        if (!addressData?.landMark) {
            errors.landMark = "LandMark is required";
        }
        if (!addressData?.country) {
            errors.country = "Country is required";
        }
        if (!/^\d{6}$/.test(addressData?.pinCode)) {
            errors.pinCode = "Enter a valid 6-digit pincode";
        }

        if (!addressData?.pinCode) {
            errors.pinCode = "pincode is required";
        }

        if (addressData?.pinCode) {
            try {
                setIsLoading(true);
                const res = await checkAvailabeLocation(addressData?.pinCode);
                if (!res?.available) errors.pinCode = res?.message;
                if (res?.message != "Service available in this area.") {

                    toast.error(res?.message);
                }
            } catch (error) {
                console.log(error, "error at check pincode");
            } finally {
                setIsLoading(false);
            }
        }

        setValidationErrors({ ...errors });

        if (Object.keys(errors).length > 0) return;

        if (editId) {
            setIsLoading(true);
            try {
                const data = {
                    name: addressData?.fullName,
                    mobile: addressData?.phoneNumber,
                    line1: addressData?.street,
                    pincode: addressData?.pinCode,
                    country: addressData?.country,
                    state: addressData?.state|| "",
                    landmark: addressData?.landMark,
                    id: editId,
                    city: addressData?.city,
                };

                const response = await axiosHandler.put("/address", {
                    id: `${data.id}`,
                    ...data,
                });
                toggleDrawer();

                if (response.data) {
                    setSelectedAddress(null);
                    dispatch(editAddress(response?.data?.data));
                }
            } catch (error) {
                console.log("error at AddressAPi put", error);
            } finally {
                setIsLoading(false);
            }
        } else {
            try {
                const data = {
                    name: addressData?.fullName,
                    mobile: addressData?.phoneNumber,
                    line1: addressData?.street,
                    pincode: addressData?.pinCode,
                    country: addressData?.country,
                    state: addressData?.state ,
                    landmark: addressData?.landMark,
                    id: user?.id,
                    city: addressData?.city,
                };

                dispatch(addUserAddress(data));
                toggleDrawer();
            } catch (error) {
                console.log("error at AddAddressAPi", error);
            }
        }
    };


    return (
        <div className=" overflow-y-scroll scrollbar-thin h-[700px] ">
            <div className="px-8 py-12 space-y-6 ">
                <AiOutlineCloseCircle className="text-gray-700 cursor-pointer sm:hidden" size={18} onClick={toggleDrawer}
                />
                <div className="space-y-5 ">

                    <h1 className="font-bold text-[20px]"> Add Your Address</h1>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="block">Full Name</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your Name"
                                name="fullName"
                                value={addressData?.fullName || ''}
                                onChange={handleChange}
                            />
                            {validationErrors?.fullName && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors?.fullName}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center mb-4"></div>
                        <div className="space-y-2">
                            <label className="block"> Phone Number</label>

                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-2 w-full px-4 text-[14px]"
                                placeholder="Enter Your PhoneNumber"
                                name="phoneNumber"
                                value={addressData?.phoneNumber || ''}
                                onChange={handleChange}
                            />
                            {validationErrors?.phoneNumber && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.phoneNumber}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">Street</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your Street"
                                name="street"
                                value={addressData?.street || ''}
                                onChange={handleChange}
                            />
                            {validationErrors?.street && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.street}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">LandMark</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your LandMark"
                                name="landMark"
                                value={addressData?.landMark || ''}
                                onChange={handleChange}
                            />
                            {validationErrors?.landMark && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.landMark}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">City</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your City"
                                name="city"
                                value={addressData?.city || ''}
                                onChange={handleChange}
                            />
                            {validationErrors?.city && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.city}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">State</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your State"
                                name="state"
                                value={addressData?.state || ''}
                                onChange={handleChange}
                            />
                            {validationErrors.state && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.state}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">Country</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm py-1 w-full px-4"
                                placeholder="Enter Your Country"
                                name="country"
                                value={addressData?.country || 
                                ''
                                }
                                onChange={handleChange}
                            />
                            {validationErrors.country && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.country}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className="block">Pincode</label>
                            <input
                                type="text"
                                className="border-[2px]  border-gray-400 rounded-sm px-4 py-1 w-full"
                                placeholder="Enter Your Pincode"
                                name="pinCode"
                                value={addressData?.pinCode || ''}
                                onChange={handleChange}
                            />
                            {validationErrors.pinCode && (
                                <p className="text-red-500 text-sm">
                                    {validationErrors.pinCode}
                                </p>
                            )}
                        </div>
                        <div className="flex justify-center gap-x-10 py-5 pb-10">
                            <button
                                onClick={handleSubmit}
                                className="bg-orange-400 px-10 py-2 text-white rounded-md"
                            >
                                {editId ? "Update" : "Submit"}
                            </button>
                            <button
                                className="bg-gray-300 px-10 py-2  text-black rounded-md"
                                onClick={toggleDrawer}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex gap-x-5 text-[14px]"></div>
            </div>
        </div>
    )
})

export default OrderPlacedAddress
