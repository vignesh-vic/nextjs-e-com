import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

const HomePageFooter = () => {
  const dateyear = new Date();
  const router = useRouter()
  const routepath = router.pathname.split("/")[1]
  return (
    <footer className="">
      <div className="bg-gray-200 flex flex-col sm:flex-row justify-between items-center border  text-gray-100">
        <div className="py-3 w-[95%] mx-auto flex flex-col gap-y-2 lg:flex-row justify-between items-center">
          <div>
            <h1 className="font-bold text-2xl text-gray-900">
              Learn first about discounts
            </h1>
            <p className="text-gray-500 text-lg">
              As well as news, special offers and promotions
            </p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 text-sm pl-2 md:pl-8 mx-auto mt-1">
        <div className="w-full mt-3 text-[16px]">
          <h4 className={`font-semibold text-xl pb-4 `}>About</h4>
          <ul className="grid gap-y-3">
            <Link href="/AboutUs">
              <li className={`${routepath == 'AboutUs' ? 'text-orange-500 font-bold' : ''  }`}>About Us</li>
            </Link>
            <Link href="/TermsofUse">
              <li className={`${routepath == 'TermsofUse' ? 'text-orange-500 font-bold' : ''  }`}>Terms of Use</li>
            </Link>
            <Link href="/Privacypolicy">
              <li className={`${routepath == 'Privacypolicy' ? 'text-orange-500 font-bold' : ''}`}>Privacy Policy</li>
            </Link>
          </ul>
        </div>
        <div className="w-full mt-3 text-[16px]  py-4 sm:py-0">
          <h4 className="font-semibold text-xl pb-4">Customer Service</h4>
          <ul className="grid gap-y-3">
            <Link href={"/AboutWarranty"}>
              <li className={`${routepath == 'AboutWarranty' ? 'text-orange-500 font-bold' : ''}`} >About Warranty</li>
            </Link>
            <Link href="/Returnpolicy">
              <li className={`${routepath == 'Returnpolicy' ? 'text-orange-500 font-bold' : ''}`}>Return Policy</li>
            </Link>
            <Link href="/ContactUs">
              <li className={`${routepath == 'ContactUs' ? 'text-orange-500 font-bold' : ''}`}>Contact Us</li>
            </Link>
          </ul>
        </div>
        <div className="w-full mt-3 text-[16px]  py-4 sm:py-0">
          <h4 className="font-semibold text-xl pb-4">Payment & Shipping</h4>
          <ul className="grid gap-y-3">
            <Link href="/Shipingpolicy">
              <li className={`${routepath == 'Shipingpolicy' ? 'text-orange-500 font-bold' : ''}`}>Shipping Policy</li>
            </Link>
            <Link href="/Careers">
              <li className={`${routepath == 'Careers' ? 'text-orange-500 font-bold' : ''}`}>Careers</li>
            </Link>
          </ul>
        </div>
        <div className="w-full mt-3 text-[16px] pb-4 sm:py-0">
          <h4 className="font-semibold text-xl pb-4">Contact Us</h4>
          <ul className="grid gap-y-2">
            <p className="">
              8th Floor, Mayflower Valencia,
              <br />
              Avinashi Road, Coimbatore, Tamilnadu 641004
            </p>
            <p className="">
              Customer Support:
              <br />
              support@Zetbazar.com
            </p>
            <p className="">
              Customer Care:
              <br />
              +91 9843898458
            </p>
          </ul>
        </div>

        <div className="w-full space-y-1">
          <div className="border py-5 px-8 space-y-3 bg-gray-200 rounded">
            <h4 className="font-semibold text-2xl md:text-xl">Follow Us</h4>
            <div className="flex gap-x-7">
              <Link href="https://www.facebook.com/iZETPe/" target="_blank">
                <img
                  src="/facebook.png"
                  className="h-8 md:h-6"
                  alt="Facebook"
                />
              </Link>
              <Link
                href="https://www.instagram.com/izet_epayment_pvt/"
                target="_blank"
              >
                <img
                  src="/instagrame.png"
                  alt="Instagram"
                  className="h-8 md:h-6"
                />
              </Link>
              <Link href="https://www.youtube.com/@ZetpeAtm" target="_blank">
                <img src="/youtube.png" alt="YouTube" className="h-8 md:h-6" />
              </Link>
              <Link
                href="https://in.linkedin.com/company/izetpe"
                target="_blank"
              >
                <img src="/linkedin.png" alt="Twitter" className="h-8 md:h-6" />
              </Link>
            </div>
          </div>

          <div className="border py-5 px-8 space-y-3 bg-gray-200 rounded">
            <h4 className="font-semibold text-xl md:text-lg">
              Experience Zetbazar App on Mobile
            </h4>
            <div className="grid grid-cols-3 md:grid-cols-2 ">
              <img
                src="/newplay.png"
                className="w-[90px] h-8 "
                alt="Google Play"
              />
              <img
                src="/newstore.png"
                className="w-[90px] h-8 "
                alt="App Store"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="py-3  border mt-1 bg-black text-sm">
        <h4 className=" text-center text-white ">
          {dateyear.getFullYear()} Zetbazar.com all rights reserved
        </h4>
      </div>
    </footer>
  );
};

export default HomePageFooter;
