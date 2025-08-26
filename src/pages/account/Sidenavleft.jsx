import authRoute from "@/authentication/authRoute";
import PopUpModel from "@/layouts/PopUpModel ";
import { resetCart } from "@/slices/cart/CartItemsSlice";
import { clearUser } from "@/slices/UserSlice";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Sidenavleft = () => {
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state?.userState);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const toggleopen = () => {
    setOpen(!open);
  };

  const onClose = () => {
    setIsOpen(!isOpen);
  };

  const userMenu = [
    {
      icon: "/my_account.png",
      category: "MyAccount",
      link: "/account/Myaccount",
      checkName: "MyAccount",
    },
    {
      icon: "/my_order.png",
      category: "Orders",
      link: "/account/orders",
      checkName: "orders",
    },
    {
      icon: "/wishlist_1.png",
      category: "Wishlist",
      link: "/account/Wishlist",
      checkName: "Wishlist",
    },
    {
      icon: "/wallet_1.png",
      category: "Wallet",
      link: "/account/Wallet",
      checkName: "Wallet",
    },

    {
      icon: "/notification_1.png",
      category: "Notifications",
      link: "/account/Notifications",
      checkName: "Notifications",
    },
    {
      icon: "/become_a_seller.png",
      category: "Become a Seller",
      link: "/account/Seller",
      checkName: "Seller",
    },
    {
      icon: "/faq.png",
      category: "Faq",
      link: "/account/Faques",
      checkName: "Faques",
    },
    {
      icon: "/logout_1.png",
      category: "Logout",
    },
  ];

  let pathName = router.pathname.split("/");

  const handleClick = (data) => {
    switch (data) {
      case "Logout":
        handleLogout();
        break;
    }
  };

  const handleLogout = () => {
    setIsOpen(true);
  };

  const logoutConfrim = () => {
    setIsOpen(false);
    localStorage.removeItem("user");
    localStorage.removeItem("userProfileInfo");
    dispatch(clearUser());
    dispatch(resetCart());
    router.push("/");
  };

  return (
    <div className=" relative min-w-[22%]  ">
      <div className="flex p-2 ">
        <div className=" space-y-3 ">
          <div className=" bg-white border border-slate-200 shadow-md rounded-full flex gap-4 px-3 py-2">
            <div className="inline-flex items-center justify-center w-12 h-12 text-xl text-white bg-orange-400 rounded-full">
              {user?.userName[0]}
            </div>
            <div className="flex items-center flex-wrap w-[50px] ">
              <h1 className="text-black">{user?.userName} </h1>
            </div>
          </div>
          <div className="bg-white border border-slate-200 shadow-lg px-10 py-7 space-y-5  rounded-sm">
            {userMenu.map((val, i) => {
              return (
                <div
                  key={i}
                  className={` text-black font-bold  text-[15px] gap-x-2 space-y-2 `}
                >
                  <Link
                    href={val.link ? val.link : "#"}
                    onClick={(e) => {
                      if (val.category === "Logout") {
                        e.preventDefault();
                        handleClick(val.category);
                      } else {
                        handleClick(val.category);
                      }
                    }}
                  >
                    <div
                      className={`flex items-center ${
                        val?.checkName?.toLowerCase() ==
                        pathName[pathName.length - 1].toLowerCase()
                          ? "bg-orange-200"
                          : ""
                      } hover:bg-orange-200 px-2 py-1 rounded-sm`}
                    >
                      {val?.icon && (
                        <img
                          src={val?.icon}
                          className="w-[25px] inline-block mr-3 bg-inherit cursor-pointer"
                          alt=""
                        />
                      )}

                      {val?.category}
                      {i === 0
                        ? val.img && (
                            <img
                              src={val.img}
                              className="w-4 h-4 ml-5 cursor-pointer "
                              alt=""
                              onClick={toggleopen}
                            />
                          )
                        : null}
                    </div>
                  </Link>

                  <div>
                    {open ? (
                      <ul className="pl-9 text-gray-400 space-y-3">
                        {val.Children &&
                          val.Children.map((val1, j) => {
                            return (
                              <div key={j}>
                                <Link href={val1.link}>{val1.category}</Link>
                              </div>
                            );
                          })}
                      </ul>
                    ) : null}
                  </div>
                </div>
              );
            })}
            <img src="/Profile.png" alt="" />
          </div>
        </div>
      </div>
      <PopUpModel isOpen={isOpen} onClose={onClose}>
        <div className=" ">
          <div className="p-5">
            <h2 className="text-md font-semibold text-gray-600">
              Are you sure you want to log out?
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
              onClick={logoutConfrim}
              className="px-4 py-2 text-white - bg-orange-400 rounded-md hover:bg-orange-500 transition"
            >
              Yes
            </button>
          </div>
        </div>
      </PopUpModel>
    </div>
  );
};

export default authRoute(Sidenavleft);
