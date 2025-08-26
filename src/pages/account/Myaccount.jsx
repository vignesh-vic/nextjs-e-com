import {
  addUserAddress,
  deleteAddressSlice,
  editAddress,
  setAddress,
} from "@/slices/AddressSlice";
import { FaLocationDot } from "react-icons/fa6";
import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { IoMdAddCircleOutline, IoMdArrowDropdown } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import Sidenavleft from "./Sidenavleft";
import { deleteAddressApi, getAddress } from "@/Api/AddressApi";
import RoundLoader from "@/components/ui/roundLoader";
import axiosHandler from "@/utils/axiosHandler";
import { MdDelete } from "react-icons/md";
import PopUpModel from "@/layouts/PopUpModel ";
import authRoute from "@/authentication/authRoute";

const Myaccount = () => {
  const dispatch = useDispatch();
  const [Open, setOpen] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [addressData, setAddressData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [addDeleteId, setAddDeleteId] = useState(null);

  const { user } = useSelector((state) => state?.userState);
  const { getAddressState } = useSelector((state) => state?.addressState);
  const [add, setAdd] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
      fetch(url)
        .then((res) => res.json())
        .then((data) => setAdd(data.address));
    });
  }, []);

  const handleSubmit = async () => {
    let errors = {};
    if (!addressData.fullName) {
      errors.fullName = "Full Name is required";
    }
    if (!/^\d{10}$/.test(addressData.phoneNumber)) {
      errors.phoneNumber = "Enter a valid 10-digit phone number";
    }
    if (!addressData.street) {
      errors.street = "Street is required";
    }
    if (!addressData.emailAddress) {
      errors.emailAddress = "EmailAddress is required";
    }
    if (!addressData.city) {
      errors.city = "City is required";
    }
    if (!addressData.state) {
      errors.state = "State is required";
    }
    if (!addressData.landMark) {
      errors.landMark = "LandMark is required";
    }
    if (!addressData.country) {
      errors.country = "Country is required";
    }
    if (!/^\d{6}$/.test(addressData.pincode)) {
      errors.pincode = "Enter a valid 6-digit pincode";
    }
    setValidationErrors({ ...errors });
    if (Object.keys(errors).length > 0) return;
    setAddressData({
      fullName: "",
      phoneNumber: "",
      emailAddress: "",
      street: "",
      landMark: "",
      country: "",
      city: "",
      state: "",
      pincode: "",
    });

    if (editId) {
      setIsLoading(true);

      try {
        const data = {
          name: addressData?.fullName,
          mobile: addressData?.phoneNumber,
          line1: addressData?.street,
          pincode: addressData?.pincode,
          country: addressData?.country,
          state: addressData?.state,
          landmark: addressData?.landMark,
          id: editId,
          city: addressData?.city,
        };

        const response = await axiosHandler.put("/address", {
          id: `${data.id}`,
          ...data,
        });

        if (response.data) {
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
          name: addressData.fullName,
          mobile: addressData.phoneNumber,
          email: addressData.emailAddress,
          line1: addressData.street,
          pincode: addressData.pincode,
          country: addressData.country,
          state: addressData.state,
          landmark: addressData.landMark,
          id: user.id,
          city: addressData.city,
        };

        dispatch(addUserAddress(data));
        setAddressData({
          fullName: "",
          phoneNumber: "",
          emailAddress: "",
          street: "",
          landMark: "",
          country: "",
          city: "",
          state: "",
          pincode: "",
        });
      } catch (error) {
        console.log("error at AddAddressAPi", error);
      }
    }
  };

  const toggleopen = () => {
    setOpen(!Open);
  };

  const onClose = () => {
    setIsOpen(!isOpen);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddressData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLocation = () => {
    setAddressData((prev) => ({
      ...prev,
      city: add?.state_district,
      street: add?.suburb,
      state: add?.state,
      country: add?.country,
      pincode: add?.postcode,
    }));
    setShowLocationPopup(false);
  };

  const toggleLocationPopup = () => {
    setShowLocationPopup(!showLocationPopup);
  };

  const getAddressApi = async () => {
    setIsLoading(true);
    const storedData = localStorage.getItem("user");
    const localData = JSON.parse(storedData);
    try {
      if (localData) {
        const res = await getAddress(localData.id);
        dispatch(setAddress(res?.data));
      }
    } catch (error) {
      console.log("error at getAddressApi", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAddressApi();
  }, []);

  const handleEdit = (data) => {
    setEditId(data.id);
    setAddressData({
      fullName: data?.name,
      phoneNumber: data?.mobile,
      street: data?.line1,
      landMark: data?.landmark,
      city: data?.city,
      state: data?.state,
      country: data?.country,
      pincode: data?.pincode,
    });
    toggleopen();
  };

  const AddDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await deleteAddressApi(addDeleteId);
      const filterData = getAddressState.filter(
        (data) => data.id !== addDeleteId
      );
      dispatch(deleteAddressSlice(filterData));
    } catch (error) {
      console.log("error at getAddress", error);
    } finally {
      setIsOpen(false);
      setIsLoading(false);
    }
  };

  const deleteAddress = async (id) => {
    setAddDeleteId(id);
    setIsOpen(true);
  };

  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1   xl:py-3">
          <div className="">
            <div className=" ">
              <div className="flex gap-x-10">
                <div className="flex-1 px-5">
                  <div className=" space-y-5">
                    <div className=" bg-white text-black px-20 py-5 space-y-3">
                      {getAddressState?.length == 0 && (
                        <>
                          <div className="flex justify-center items-center">
                            <img
                              src="/notAddress.png"
                              alt="addressImg"
                              className="h-56"
                            />
                          </div>
                          <p className="text-center">Address Not Found</p>
                        </>
                      )}
                      {getAddressState == null ? (
                        <RoundLoader />
                      ) : (
                        getAddressState &&
                        getAddressState != undefined &&
                        getAddressState?.length > 0 &&
                        getAddressState?.map((data) => (
                          <div
                            key={data?.id}
                            className="flex justify-between border-2 border-gray-400 p-6 rounded-md"
                          >
                            <div className="space-y-2">
                              <h1 className="font-bold text-[18px]">
                                {data?.name}
                              </h1>
                              <p className="text-[14px]"> {data?.mobile}</p>
                              <p className="text-[14px]">
                                {data?.line1},{data?.city},{data?.state},
                                {data?.country}-{data?.pincode}
                              </p>
                            </div>
                            <div className="font-bold flex justify-center items-center text-blue-950 text-[18px]">
                              <div
                                className="gap-x-1 flex items-center cursor-pointer"
                                onClick={() => handleEdit(data)}
                              >
                                <FaEdit />
                                <p>Edit</p>
                                <MdDelete
                                  className="text-red-500 cursor-pointer"
                                  onClick={() => {
                                    deleteAddress(data?.id);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    <div>
                      {!isLoading && (
                        <div
                          className="flex justify-between cursor-pointer  bg-orange-200 text-black font-bold px-7 py-3"
                          onClick={toggleopen}
                        >
                          <div className="flex items-center gap-3 text-[16px]">
                            <IoMdAddCircleOutline />
                            <p>Add New Address</p>
                          </div>
                          <div>
                            <IoMdArrowDropdown
                              className={`text-2xl transform transition-transform duration-300 ${
                                Open ? "rotate-180" : "rotate-0"
                              }`}
                            />
                          </div>
                        </div>
                      )}

                      {Open ? (
                        isLoading ? (
                          <RoundLoader />
                        ) : (
                          <div className="bg-white px-14 py-5 transition-all duration-500   text-black  text-[16px] ">
                            <div className="flex">
                              <div className=" px-5 py-2 w-[45%]">
                                <div className="flex-1 space-y-4 ">
                                  <div className="space-y-2">
                                    <label className="block">First Name</label>
                                    <input
                                      type="text"
                                      placeholder="Enter a Number"
                                      className="border-[2px] px-2  border-gray-400 rounded-md py-2 text-sm w-full"
                                      name="fullName"
                                      value={addressData.fullName}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.fullName && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.fullName}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">
                                      Phone Number
                                    </label>

                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md 1 w-full text-sm p-2"
                                      placeholder="Enter a Number"
                                      name="phoneNumber"
                                      value={addressData.phoneNumber}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.phoneNumber && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.phoneNumber}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">
                                      Email Address
                                    </label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm w-full px-2"
                                      placeholder="Enter a Mail Id"
                                      name="emailAddress"
                                      value={addressData.emailAddress}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.emailAddress && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.emailAddress}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">Street</label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm px-2 w-full"
                                      placeholder="Enter a Street"
                                      name="street"
                                      value={addressData.street}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.street && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.street}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">Landmark</label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm px-2 w-full"
                                      placeholder="Enter a Street"
                                      name="landMark"
                                      value={addressData.landMark}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.landMark && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.landMark}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">City</label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm w-full px-2"
                                      placeholder="Enter a City"
                                      name="city"
                                      value={addressData.city}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.city && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.city}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">State</label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm w-full px-2 "
                                      placeholder="Enter a State"
                                      name="state"
                                      value={addressData.state}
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
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm w-full px-2 "
                                      placeholder="Enter a State"
                                      name="country"
                                      value={addressData.country}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.country && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.country}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-2">
                                    <label className="block">pincode</label>
                                    <input
                                      type="text"
                                      className="border-[2px]  border-gray-400 rounded-md py-2 text-sm w-full px-2"
                                      placeholder="Enter a pincode"
                                      name="pincode"
                                      value={addressData.pincode}
                                      onChange={handleChange}
                                    />
                                    {validationErrors.pincode && (
                                      <p className="text-red-500 text-sm">
                                        {validationErrors.pincode}
                                      </p>
                                    )}
                                  </div>
                                  <div className="space-y-4">
                                    <div className="px-24">
                                      {editId ? (
                                        <button
                                          onClick={handleSubmit}
                                          className="bg-orange-400 px-8 py-2 text-white text-[16px] rounded-sm"
                                        >
                                          Update
                                        </button>
                                      ) : (
                                        <button
                                          onClick={handleSubmit}
                                          className="bg-orange-400 px-8 py-2 text-white text-[16px] rounded-sm"
                                        >
                                          Submit
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="px-8 py-5 flex-1 space-y-3 ">
                                <button
                                  onClick={toggleLocationPopup}
                                  className=" bg-orange-400 text-white p-3 text-md rounded-sm"
                                >
                                  Use My Current Location
                                </button>

                                {/* showLocationPopup */}

                                {showLocationPopup ? (
                                  <div className="inset-0 fixed flex justify-center items-center bg-black bg-opacity-50 z-50 ">
                                    <div className="w-[400px] h-[340px] bg-white text-black rounded-sm shadow-lg ">
                                      <div className="text-center space-y-5">
                                        <div className="flex items-center justify-center mt-8 ">
                                          <FaLocationDot className="text-[65px] text-orange-400 " />
                                        </div>
                                        <h1 className="text-lg font-bold   text-center ">
                                          Location Found
                                        </h1>

                                        {/* Location Data */}
                                        <p className="px-12 text-[14px]">
                                          {add ? (
                                            <div className="">
                                              {add?.suburb},
                                              {add?.state_district},{add?.state}
                                              ,{add?.country}-{add?.postcode}
                                            </div>
                                          ) : (
                                            <div>loading...</div>
                                          )}
                                        </p>

                                        <div className=" flex justify-center items-center  space-y-2 flex-col text-[14px] ">
                                          <button
                                            onClick={handleLocation}
                                            className="bg-orange-400 px-8 py-3  text-white rounded-sm"
                                          >
                                            CONFIRM ADDRESS
                                          </button>
                                          <button
                                            onClick={() =>
                                              setShowLocationPopup(false)
                                            }
                                            className="py-2"
                                          >
                                            Cancel
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        )
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PopUpModel isOpen={isOpen} onClose={onClose}>
        <div className=" ">
          <h1 className="px-3 border-b border-gray-400  py-2 font-bold text-red-800">Confirmation</h1>

          <div className="p-5">
            <h2 className="text-md font-semibold text-gray-600">
              Do you want to delete this address?
            </h2>
          </div>
          <div className="flex p-5 justify-end mt-4 space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={AddDeleteConfirm}
              className="px-4 py-2 text-white - bg-orange-400 rounded-md hover:bg-orange-500 transition"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-t-2 border-white  border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Delete"
              )}
            </button>
          </div>
        </div>
      </PopUpModel>
    </>
  );
};

export default authRoute(Myaccount);
