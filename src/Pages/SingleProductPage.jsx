
import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getProductID } from "../APIs/Productapi";

const SingleProductPage = () => {
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const reviewSliderRef = useRef(null);

  const {
    data,
    isError,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["singleProduct", id],
    queryFn: () => getProductID(id),
    enabled: !!id,
  });

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 font-medium">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-red-500">
          {error?.message || "Something went wrong!"}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-500">Product not found!</p>
      </div>
    );
  }

  // Product Calculations
  const discountedPrice =
    data.price - (data.price * data.discountPercentage) / 100;

  const images = data.images?.length
    ? data.images
    : [data.thumbnail];

  const isInStock = data.stock > 0;

  const scrollReviews = (direction) => {
    if (reviewSliderRef.current) {
      reviewSliderRef.current.scrollBy({
        left: direction === "next" ? 380 : -380,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="bg-white min-h-screen text-gray-900">

      {/* ================= BREADCRUMB ================= */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5">

        <div className="flex items-center gap-2 text-sm text-gray-400 flex-wrap">

          <span className="hover:text-black cursor-pointer">
            Home
          </span>

          <span>/</span>

          <span className="capitalize hover:text-black cursor-pointer">
            {data.category}
          </span>

          <span>/</span>

          <span className="text-gray-900 font-medium truncate max-w-[180px] sm:max-w-none">
            {data.title}
          </span>

        </div>

      </div>

      {/* ================= PRODUCT DETAILS ================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT: PRODUCT GALLERY */}

          <div className="w-full">

            {/* Main Image */}

            <div className="relative bg-[#f7f7f7] rounded-2xl overflow-hidden h-[380px] sm:h-[480px] flex items-center justify-center group">

              {data.discountPercentage > 0 && (
                <span className="absolute top-5 left-5 z-10 bg-black text-white text-xs font-bold tracking-wide px-4 py-2 rounded-full">
                  -{Math.round(data.discountPercentage)}% OFF
                </span>
              )}

              <img
                src={images[activeImage]}
                alt={data.title}
                className="w-full h-full object-contain p-8 sm:p-12 transition-transform duration-500 group-hover:scale-105"
              />

            </div>

            {/* Thumbnail Gallery */}

            <div className="flex gap-3 mt-5 overflow-x-auto pb-2">

              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#f7f7f7] border-2 transition-all ${
                    activeImage === index
                      ? "border-black"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${data.title} ${index + 1}`}
                    className="w-full h-full object-contain p-2"
                  />
                </button>
              ))}

            </div>

            {/* Product Highlights */}

            <div className="grid grid-cols-3 gap-3 mt-8">

              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-xl mb-2">✦</div>
                <p className="text-xs sm:text-sm font-medium">
                  Quality Product
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-xl mb-2">↗</div>
                <p className="text-xs sm:text-sm font-medium">
                  Easy Shopping
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-xl mb-2">♡</div>
                <p className="text-xs sm:text-sm font-medium">
                  Customer Care
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT: PRODUCT INFORMATION */}

          <div className="flex flex-col">

            {/* Brand & Category */}

            <div className="flex items-center gap-3">

              <span className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
                {data.brand || "Our Collection"}
              </span>

              <span className="w-1 h-1 bg-gray-400 rounded-full" />

              <span className="text-xs text-gray-500 capitalize">
                {data.category}
              </span>

            </div>

            {/* Product Title */}

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] leading-tight font-bold mt-4 tracking-tight">
              {data.title}
            </h1>

            {/* Rating */}

            <div className="flex items-center flex-wrap gap-3 mt-5">

              <div className="flex items-center gap-1 text-amber-500 text-lg">
                {"★".repeat(Math.round(data.rating))}
                {"☆".repeat(5 - Math.round(data.rating))}
              </div>

              <span className="text-sm font-semibold">
                {data.rating} / 5
              </span>

              <span className="text-sm text-gray-400">
                ({data.reviews?.length || 0} customer reviews)
              </span>

            </div>

            {/* Pricing */}

            <div className="mt-8 pb-7 border-b border-gray-200">

              <div className="flex items-center flex-wrap gap-3">

                <span className="text-3xl sm:text-4xl font-bold">
                  ${discountedPrice.toFixed(2)}
                </span>

                {data.discountPercentage > 0 && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      ${data.price.toFixed(2)}
                    </span>

                    <span className="bg-green-50 text-green-700 text-xs font-bold px-3 py-2 rounded-full">
                      SAVE {data.discountPercentage.toFixed(2)}%
                    </span>
                  </>
                )}

              </div>

              <p className="text-sm text-gray-400 mt-3">
                Inclusive of all applicable taxes.
              </p>

            </div>

            {/* Description */}

            <div className="mt-7">

              <h3 className="font-semibold text-lg mb-3">
                Product Description
              </h3>

              <p className="text-gray-500 text-sm sm:text-base leading-7">
                {data.description}
              </p>

            </div>

            {/* Availability */}

            <div className="mt-7 flex items-center justify-between flex-wrap gap-3 bg-gray-50 rounded-xl p-4">

              <div className="flex items-center gap-3">

                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isInStock ? "bg-green-500" : "bg-red-500"
                  }`}
                />

                <span className={`text-sm font-semibold ${
                  isInStock ? "text-green-700" : "text-red-600"
                }`}>
                  {isInStock ? "In Stock" : "Out of Stock"}
                </span>

              </div>

              <span className="text-xs text-gray-500">
                {data.stock} units available
              </span>

            </div>

            {/* Quantity Selector */}

            <div className="mt-8">

              <h3 className="font-semibold text-sm mb-3">
                Select Quantity
              </h3>

              <div className="flex items-center justify-between border border-gray-200 rounded-xl w-36 overflow-hidden">

                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  disabled={quantity <= 1}
                  className="w-11 h-12 hover:bg-gray-100 disabled:opacity-40 text-xl"
                >
                  −
                </button>

                <span className="font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(data.stock, q + 1)
                    )
                  }
                  disabled={!isInStock || quantity >= data.stock}
                  className="w-11 h-12 hover:bg-gray-100 disabled:opacity-40 text-xl"
                >
                  +
                </button>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 mt-7">

              <button
                disabled={!isInStock}
                className="flex-1 bg-black text-white rounded-xl py-4 font-semibold text-sm hover:bg-gray-800 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>

              <button
                disabled={!isInStock}
                className="flex-1 border border-black rounded-xl py-4 font-semibold text-sm hover:bg-gray-100 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>

            </div>

            {/* Additional Details */}

            <div className="mt-9 border-t border-gray-200 pt-6 space-y-5">

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400">SKU</span>
                <span className="font-medium text-right">
                  {data.sku}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400">Shipping</span>
                <span className="font-medium text-right">
                  {data.shippingInformation}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400">Warranty</span>
                <span className="font-medium text-right">
                  {data.warrantyInformation}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400">Return Policy</span>
                <span className="font-medium text-right">
                  {data.returnPolicy}
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= PRODUCT SPECIFICATIONS ================= */}

      <section className="bg-[#f8f8f8] mt-10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

          <div className="mb-8">
            <p className="text-xs uppercase tracking-[3px] text-gray-400 font-semibold">
              Product Details
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold mt-3">
              Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {[
              { label: "Brand", value: data.brand || "N/A" },
              { label: "Category", value: data.category },
              { label: "Weight", value: `${data.weight} g` },
              {
                label: "Minimum Order",
                value: `${data.minimumOrderQuantity} units`,
              },
              {
                label: "Dimensions",
                value: data.dimensions
                  ? `${data.dimensions.width} × ${data.dimensions.height} × ${data.dimensions.depth}`
                  : "N/A",
              },
              { label: "SKU", value: data.sku },
              { label: "Availability", value: data.availabilityStatus },
              {
                label: "Warranty",
                value: data.warrantyInformation,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-100"
              >
                <p className="text-xs text-gray-400 mb-2">
                  {item.label}
                </p>

                <p className="text-sm font-semibold break-words">
                  {item.value}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= CUSTOMER REVIEWS SLIDER ================= */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Review Heading */}

        <div className="flex items-end justify-between gap-4 mb-9">

          <div>
            <p className="text-xs uppercase tracking-[3px] text-gray-400 font-semibold">
              Testimonials
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold mt-3">
              What Customers Say
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Real feedback from product reviews.
            </p>
          </div>

          {/* Slider Navigation */}

          <div className="flex gap-2 shrink-0">

            <button
              onClick={() => scrollReviews("prev")}
              aria-label="Previous reviews"
              className="w-11 h-11 rounded-full border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              ←
            </button>

            <button
              onClick={() => scrollReviews("next")}
              aria-label="Next reviews"
              className="w-11 h-11 rounded-full border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              →
            </button>

          </div>

        </div>

        {/* Review Cards */}

        {data.reviews?.length > 0 ? (

          <div
            ref={reviewSliderRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5"
            style={{ scrollbarWidth: "none" }}
          >

            {data.reviews.map((review, index) => (

              <article
                key={index}
                className="snap-start shrink-0 w-[85%] sm:w-[360px] border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-300 bg-white"
              >

                {/* Card Top */}

                <div className="flex justify-between items-center gap-3">

                  <div className="flex gap-1 text-amber-500 text-lg">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>

                  <span className="text-xs text-gray-400">
                    {new Date(review.date).toLocaleDateString()}
                  </span>

                </div>

                {/* Review Content */}

                <div className="mt-6 min-h-[95px]">

                  <h3 className="text-base font-bold mb-3">
                    Customer Feedback
                  </h3>

                  <p className="text-sm text-gray-500 leading-7">
                    "{review.comment}"
                  </p>

                </div>

                {/* Customer Info */}

                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">

                  <div className="w-11 h-11 shrink-0 rounded-full bg-gray-100 flex items-center justify-center text-gray-800 font-bold">
                    {review.reviewerName.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">

                    <h4 className="text-sm font-semibold truncate">
                      {review.reviewerName}
                    </h4>

                    <p className="text-xs text-gray-400 mt-1">
                      Customer Review
                    </p>

                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500">
              No customer reviews available yet.
            </p>
          </div>

        )}

      </section>

    </main>
  );
};

export default SingleProductPage;
    