import { FaStar } from "react-icons/fa";
import { useRouter } from "next/router";
import { memo } from "react";

const ProductCard = memo(({
    products,
    toggleLiked,
    isProductInCart,
    handleAddToCart,
    cartLoading,
    ImageUrl,
}) => {
    const router = useRouter();
    const product = products?.variants[0]

    return (
        <div className="py-5">
            <div
                className="mx-auto md:max-w-[185px] bg-white p-2 overflow-hidden rounded-lg cursor-pointer relative duration-300 ease-in-out hover:shadow-custom border-[1px] border-gray-300 group"
            >
                {/* Favorite Icon */}
                <div
                    onClick={() => toggleLiked(products)}
                    className={`heart-icon absolute right-[0%] top-[0%] z-10 ${products?.isWishlist ? "liked" : ""
                        }`}
                ></div>

                <div
                    onClick={() =>
                        router.push(
                            `/product/${products?.id}?variantId=${product?.id}`
                        )
                    }
                >
                    {/* Discount Badge */}
                    {
                        product?.discount != 0 &&

                        <div className="absolute bottom-[42%] rounded-r-lg bg-blue-900 text-white text-xs font-bold px-2 py-1 z-10">
                            {product?.discount}% <span>OFF</span>
                        </div>
                    }

                    {/* Product Image */}
                    <div className="flex bg-white p-2 justify-center h-[180px] group rounded-md">
                        <img
                            src={`${ImageUrl}${product?.images[0]}`}
                            alt="product Image"
                            className="h-[160px] object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="pt-2 pb-1">
                        <h3 className="text-xl capitalize md:text-sm font-semibold text-gray-800 truncate">
                            {products?.productName}
                        </h3>

                        {/* Ratings */}

                        <div className="flex items-center space-x-1 text-yellow-400 mt-1">
                            {Array.from({ length: products?.rating })?.map((_, index) => (
                                <FaStar key={index} size={12} />
                            ))}
                            {Array.from({
                                length: 5 - parseInt(products?.rating),
                            })?.map((_, index) => (
                                <FaStar key={index} size={12} className="text-gray-300" />
                            ))}
                            <span className="text-xs text-gray-500 ml-1">
                                ({products?.totalReviews})
                            </span>
                        </div>

                        {/* Pricing */}
                        <div className="mt-2">
                            <div className="flex items-baseline space-x-2 justify-between">
                                <span className="text-lg font-bold text-gray-800">
                                    Rs.{product?.userPrice}
                                </span>
                                <span className="text-sm line-through text-gray-400">
                                    Rs.{product?.strikePrice}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add to Cart Button */}
                {products?.productType != 'enquiry' && (isProductInCart(product?.id) ? (
                    <div
                        className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-2"
                        onClick={() => router.push(`/cart/CartItems`)}
                    >
                        <button className="text-center text-orange-400 text-sm border-[2px] border-gray-400 rounded-sm px-6 mb-3">
                            VIEW CART
                        </button>
                    </div>
                ) : (
                    <div
                        className="flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-2"
                        onClick={() => handleAddToCart(products)}
                    >
                        <button
                            className={`text-center text-sm border border-gray-300 rounded-sm px-6 py-1 font-light transition-all duration-300 ${cartLoading === product?.id
                                ? "cursor-not-allowed opacity-50"
                                : "bg-white hover:text-white hover:bg-orange-400"
                                }`}
                            disabled={cartLoading === product?.id}
                        >
                            ADD TO CART
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
})

export default ProductCard
