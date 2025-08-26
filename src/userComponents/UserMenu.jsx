import PopUpModel from "@/layouts/PopUpModel ";
import { setIsModel, setIsLogin, setIsOtpPage, setIsOtpModel } from "@/slices/authenticationSlice";
import { resetCart } from "@/slices/cart/CartItemsSlice";
import { clearUser } from "@/slices/UserSlice";
import { useRouter } from "next/router";
import { useState } from "react";
import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state?.userState);
  const { unReadCount } = useSelector((state) => state?.notifyState)
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    setIsOpen(true); // Open modal when logout is clicked
  };

  const logoutConfirm = () => {
    setIsOpen(false); // Close modal after confirmation
    localStorage.removeItem("user");
    localStorage.removeItem("userProfileInfo");
    dispatch(clearUser());
    dispatch(resetCart());
    router.push("/");
  };

  const handleClick = () => {
    dispatch(setIsOtpPage(false))
    dispatch(setIsModel(true));
    dispatch(setIsLogin(true));
    // dispatch(setIsOtpModel(true));
    // dispatch(setIsOtpPage(true))

  };

  const handleSelect = (usermenu) => {
    switch (usermenu) {
      case "My Account":
        router.push("/account/Myaccount");
        break;
      case "My Orders":
        router.push("/account/orders");
        break;
      case "Wishlist":
        router.push("/account/Wishlist");
        break;
      case "Notifications":
        router.push("/account/Notifications");
        break;
      case "NearSupport":
        router.push("/account/Elite");
        break;
      case "Logout":
        handleLogout();
        break;
    }
  };

  const languages = [
    { usermenu: "My Account", img: "/homePageImages/my-accounticon.png" },
    { usermenu: "My Orders", img: "/homePageImages/my-ordericon.png" },
    { usermenu: "Wishlist", img: "/homePageImages/wishlisticon.png" },
    {
      usermenu: 'NearSupport',
      img: "/location-1.png"

    },
    { usermenu: "Notifications", img: "/homePageImages/notificationicon.png" },
    { usermenu: "Logout", img: "/homePageImages/logouticon.png" },

  ];

  

  return (
    <div className="flex sm:justify-center relative z-50 mt-2 sm:m-0 pl-4 sm:p-0">
      <div className="inline-block text-center"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)} >
        {user ? (
          <button
            type="button"
            className="inline-flex justify-center w-full rounded-md px-0 py-2 items-center font-medium text-black"
          // Toggle menu
          >
            <p>{user?.userName?.slice(0, 8)}...</p>
            {open ? <FaCaretUp className="ml-2" /> : <FaCaretDown className="ml-2" />}
          </button>
        ) : (
          <p className="cursor-pointer text-blue-800 font-semibold" onClick={handleClick}>
            Sign in
          </p>
        )}

        {user && open && (
          <div className="p-2 absolute z-50 top-10 left-0 sm:-left-20 sm:top-10 min-w-44 rounded-sm shadow-lg bg-white ring-1 ring-black ring-opacity-10">
            <div className="py-1">
              {languages.map((option, index) => (
                <button
                  key={index}
                  className="flex items-center px-4 gap-x-3 py-2 text-sm text-black hover:bg-gray-100 hover:w-full"
                  onClick={() => handleSelect(option.usermenu)}
                >
                  {option.img && <img src={option.img} className="" height={30} width={20} alt="" />}
                  {option.usermenu}
                  {
                    option.usermenu == "Notifications" &&
                    <button className="py-2.5 px-1 relative border-2 border-transparent text-gray-800 rounded-full hover:text-gray-400 focus:outline-none focus:text-gray-500 transition duration-150 ease-in-out" aria-label="Cart">
                      <span className="absolute inset-0   -left-4 ">
                        <div className="text-orange-600" >
                            ({unReadCount.length})
                        </div>
                      </span>
                    </button>
                  }
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Logout Confirmation Modal */}
      <PopUpModel isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h1 className="px-3 border-b border-gray-400  py-2 font-bold text-red-800">Confirmation</h1>

        <div className="p-5">
          <h2 className="text-md font-semibold text-gray-600">
            Are you sure you want to log out?
          </h2>
        </div>
        <div className="flex p-5 justify-end mt-4 space-x-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={logoutConfirm}
            className="px-4 py-2 text-white bg-orange-400 rounded-md hover:bg-orange-500 transition"
          >
            Yes
          </button>
        </div>
      </PopUpModel>
    </div>
  );
}
