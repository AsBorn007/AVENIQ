import { Heart, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { UseWishListContext } from "../Context/WishlistContext";

const Card = ({ cardDetails }) => {

  const {wishList , setWishList} = UseWishListContext();
  
  const isWishListed = wishList.some(
    (item) => item.id === cardDetails?.id
  );
  
  const handleWishList = () => {
  if (isWishListed) {
    setWishList((prev) =>
      prev.filter((item) => item.id !== cardDetails.id)
    );
  } else {
    setWishList((prev) => [...prev, cardDetails]);
  }
};

  // Agar data undefined ho toh crash na ho, isliye safety check
  if (!cardDetails) return null;

  return (
    <div className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col relative">
      
      {/* 1. DISCOUNT BADGE & WISHLIST (Absolute positioned) */}
      <div className="absolute top-3 left-3 z-10">
        {cardDetails.discountPercentage > 0 && (
          <span className="bg-danger text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
            -{Math.round(cardDetails.discountPercentage)}%
          </span>
        )}
      </div>
      <button className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-text-muted hover:text-danger hover:bg-white transition-colors shadow-sm">
        <Heart onClick={handleWishList} size={18}  className={isWishListed ? "fill-red-500" : ""}/>
      </button>

      {/* 2. IMAGE SECTION */}
      <Link to={`/product/${cardDetails.id}`} className="block relative pt-[100%] bg-gray-50 overflow-hidden">
        <img
          src={cardDetails.thumbnail}
          alt={cardDetails.title}
          className="absolute top-0 left-0 w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* 3. CONTENT SECTION */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Category Name (Optional, but looks good) */}
        <span className="text-xs text-text-muted capitalize mb-1">{cardDetails.category}</span>
        
        {/* Title */}
        <Link to={`/product/${cardDetails.id}`} className="text-sm font-semibold text-text-primary line-clamp-2 mb-2 hover:text-brand transition-colors">
          {cardDetails.title}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3 mt-auto">
          <Star size={14} className="fill-warning text-warning" />
          <span className="text-xs font-medium text-text-secondary">
            {cardDetails.rating.toFixed(1)}
          </span>
          <span className="text-xs text-text-muted">
            ({cardDetails.stock} in stock)
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex flex-col">
            {/* Calculate old price based on discount */}
            {cardDetails.discountPercentage > 0 && (
               <span className="text-xs text-text-muted line-through">
                 ${(cardDetails.price / (1 - cardDetails.discountPercentage / 100)).toFixed(2)}
               </span>
            )}
            <span className="text-lg font-bold text-brand">
              ${cardDetails.price}
            </span>
          </div>
          
          <button className="bg-lavender hover:bg-brand text-brand hover:text-white p-2.5 rounded-full transition-colors duration-300 flex items-center justify-center shadow-sm">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;