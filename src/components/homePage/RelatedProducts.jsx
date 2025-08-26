import { realatedProduct } from "@/Api/relatedProduct.jsx";
import { ImageUrl } from "@/utils/ImageUrl";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { useQuery } from "react-query";

const RelatedProducts = () => {
  const router = useRouter();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const { data, isLoading } = useQuery(
    "relatedProducts",
    realatedProduct, // Function to fetch data
    {
      staleTime: 1000 * 60 * 5, // Data is fresh for 5 minutes
      cacheTime: 1000 * 60 * 10, // Cache data for 10 minutes
      enabled: isVisible,
    }
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after first load
        }
      },
      { root: null, threshold: 0.2 } // Trigger when 20% of the component is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const relatedProductData = data?.data?.slice(0, 3) || [];
  const relatedProductDataDesign = data?.data?.slice(3, 6) || [];

  return (
    <div className="py-1 w-[93%] mx-auto space-y-7 " ref={sectionRef}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div key={index}>
                <div className="bg-gray-300 h-[420px] w-[320px] lg:w-[380px] grid grid-cols-2  p-5 gap-2 animate-pulse">
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                </div>
              </div>
            ))
          : relatedProductData &&
            relatedProductData != undefined &&
            relatedProductData?.length > 0 &&
            relatedProductData?.map((product, index) => {
              return (
                <>
                  <div key={index} className="block">
                    <h1 className="font-semibold text-2xl text-[#2b2bb1] py-2">
                      {product?.category}
                    </h1>
                    <div>
                      <div className="bg-relatedProductImage grid grid-cols-2 p-5 gap-1.5">
                        <img
                          className="border rounded-l-2xl object-contain rounded-tr-2xl bg-cover bg-white cursor-pointer h-[170px] w-full"
                          onClick={() =>
                            router.push(
                              `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                            )
                          }
                          alt="productImage"
                          src={
                            ImageUrl +
                            product?.stocks[0]?.variants[0]?.images[0]
                          }
                        />
                        <img
                          className="border rounded-r-2xl object-contain rounded-tl-2xl bg-white cursor-pointer h-[170px] w-full"
                          alt="productImage"
                          src={
                            ImageUrl +
                            product?.stocks[0]?.variants[0]?.images[1]
                          }
                          onClick={() =>
                            router.push(
                              `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                            )
                          }
                        />

                        <img
                          className="border rounded-l-2xl object-contain rounded-br-2xl  bg-white cursor-pointer h-[170px] w-full"
                          onClick={() =>
                            router.push(
                              `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                            )
                          }
                          alt="productImage"
                          src={
                            ImageUrl +
                            product?.stocks[0]?.variants[0]?.images[2]
                          }
                        />
                        <img
                          className="border rounded-r-2xl object-contain rounded-b-2xl  rounded-tr-2xl bg-white cursor-pointer h-[170px] w-full"
                          alt="productImage"
                          onClick={() =>
                            router.push(
                              `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                            )
                          }
                          src={
                            ImageUrl +
                            product?.stocks[0]?.variants[0]?.images[3]
                          }
                        />
                      </div>
                    </div>
                  </div>
                </>
              );
            })}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div key={index}>
                <div className="bg-gray-300 h-[420px] w-[320px] lg:w-[380px] grid grid-cols-2  p-5 gap-2 animate-pulse">
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                  <div className="bg-gray-100 w-[155px] h-[180px]"></div>
                </div>
              </div>
            ))
          : relatedProductDataDesign &&
            relatedProductDataDesign != undefined &&
            relatedProductDataDesign?.length > 0 &&
            relatedProductDataDesign?.map((product, index) => {
              return (
                <div key={index} className="">
                  <h1 className="font-semibold text-2xl text-[#ad8225] py-2">
                    {product?.category}
                  </h1>
                  <div>
                    <div className="bg-bottomRelatedProductImage grid grid-cols-2 p-5 gap-x-2 gap-y-1.5">
                      <img
                        className="border object-contain rounded-l-2xl rounded-tr-2xl bg-cover bg-white h-[170px] w-full cursor-pointer"
                        onClick={() =>
                          router.push(
                            `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                          )
                        }
                        alt="productImage"
                        src={
                          ImageUrl + product?.stocks[0]?.variants[0]?.images[0]
                        }
                      />
                      <img
                        className="border rounded-r-2xl object-contain rounded-tl-2xl h-[170px] w-full bg-white cursor-pointer"
                        alt="productImage"
                        src={
                          ImageUrl + product?.stocks[0]?.variants[0]?.images[1]
                        }
                        onClick={() =>
                          router.push(
                            `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                          )
                        }
                      />

                      <img
                        className="border rounded-l-2xl object-contain rounded-br-2xl h-[170px] w-full bg-white cursor-pointer"
                        onClick={() =>
                          router.push(
                            `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                          )
                        }
                        alt="productImage"
                        src={
                          ImageUrl + product?.stocks[0]?.variants[0]?.images[2]
                        }
                      />
                      <img
                        className="border rounded-r-2xl object-contain rounded-b-2xl  rounded-tr-2xl h-[170px] w-full bg-white cursor-pointer"
                        alt="productImage"
                        onClick={() =>
                          router.push(
                            `/product/${product?.stocks[0]?.id}?variantId=${product.stocks[0].variants[0]?.id}`
                          )
                        }
                        src={
                          ImageUrl + product?.stocks[0]?.variants[0]?.images[3]
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
};

export default RelatedProducts;
