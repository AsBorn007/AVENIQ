
import {
  ContactRound,
  FileChartColumn,
  Gem,
  Heart,
  House,
  Laptop,
  LogIn,
  ShoppingBag,
  ShoppingCartMinus,
  ShoppingCartPlus,
  Shirt,
  Store,
  Tag,
  User,
  Truck,
  RefreshCw,
  Headset,
  ShieldCheck
} from "lucide-react";

import logo from "../assets/Aveniq Logo with Delivery Emblem.png";
import BannerImage from "../assets/BannerImage/Banner-image.png";
import { url } from "zod";


//Web logo image
const logoImage = {
  logo,
};

//Nav menu item Icons 
const navmenuIcons = {
  home: House,
  shopping: Store,
  categories: FileChartColumn,
  about: User,
  contact: ContactRound,
};


// Announcement Bar Static Content 
const announcementData = {
  message: "🚚 Free Shipping on Orders Over $50 | Easy Returns",
  links: [
    {
      name: "Track Order",
      path: "/track-order",
    },
    {
      name: "Help",
      path: "/help",
    },
  ],
};
// headers icons userlogin , wishlist , cart

const  loginWishlistCartIconsGroup = {
  Userlogin :  LogIn,
  Wishlist :  Heart,
  CartIcon :  ShoppingCartPlus,

}

//Banner image and Banner Content 
// const bannerData = {
//   BannerImage,
//   badge: "Limited Time Offer",
//   title: "Upgrade Your Style",
//   highlightedTitle: "with AVENIQ",
//   description:
//     "Discover premium quality, unbeatable prices, and a smarter way to shop.",
//   primaryButton: {
//     text: "Shop Now",
//     path: "/shop",
//   },
//   secondaryButton: {
//     text: "Explore Deals",
//     path: "/deals",
//   },
//   offer: {
//     text: "Up to",
//     discount: "60%",
//     label: "OFF",
//   },
// };


const bannersData = [
  {
    id: 1,
    BannerImage: BannerImage,
    badge: "Limited Time Offer",
    title: "Upgrade Your Style",
    highlightedTitle: "with AVENIQ",
    description: "Discover premium quality, unbeatable prices, and a smarter way to shop.",
    primaryButton: {
      text: "Shop Now",
      path: "/shop",
    },
    secondaryButton: {
      text: "Explore Deals",
      path: "/deals",
    },
    offer: {
      text: "Up to",
      discount: "60%",
      label: "OFF",
    },
  },
  {
    id: 2,
    BannerImage: BannerImage,
    badge: "New Collection",
    title: "Discover Your",
    highlightedTitle: "New Look",
    description: "Explore our latest collection and find your perfect style.",
    primaryButton: {
      text: "Explore Now",
      path: "/shop",
    },
    secondaryButton: {
      text: "View Collection",
      path: "/categories",
    },
    offer: {
      text: "Up to",
      discount: "40%",
      label: "OFF",
    },
  },
];

export const trustBarData = [
  {
    id: 1,
    icon: Truck,
    title: "Free Shipping",
    subtitle: "On orders over $50",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Secure Payment",
    subtitle: "100% secure payment",
  },
  {
    id: 3,
    icon: Headset,
    title: "24/7 Support",
    subtitle: "Always here to help",
  },
  {
    id: 4,
    icon: RefreshCw,
    title: "Easy Returns",
    subtitle: "30 days return policy",
  },
];

export const collectionData = [
  {
    id: 1,
    badge: "New Arrivals",
    title: "Modern Living, Made Easy",
    subtitle: "Discover beautiful pieces for your home.",
    buttonText: "Explore Collection",
    image: "src/assets/CollectionsCardImages/collectionCardImage1.png",
    link: "/collections/modern-living",
  },
  {
    id: 2,
    badge: "New Arrivals",
    title: "Modern Living, Made Easy",
    subtitle: "Discover beautiful pieces for your home.",
    buttonText: "Explore Collection",
    image: "src/assets/CollectionsCardImages/collectionCardImage2.png",
    link: "/collections/modern-living",
  },
];


export { logoImage, navmenuIcons ,announcementData , loginWishlistCartIconsGroup , bannersData};