
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import {
  loginWishlistCartIconsGroup,
  logoImage,
  announcementData,
} from "../Data/Static";
import WrapperContainerComponet from "./WrapperContainer/WrapperContainerComponet";
import SearchBar from "./SearchBar";
import { motion, useScroll } from "motion/react";

const Header = () => {
  const { scrollYProgress } = useScroll();

  const { logo } = logoImage;
  const { message, links } = announcementData;
 const navigate  =  useNavigate()
  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#6545ED] origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Announcement Bar */}
      <div className="bg-[#6545ED] text-white py-2">
        <WrapperContainerComponet>
          <div className="flex items-center justify-between text-xs font-medium">
            <p>{message}</p>

            <div className="flex items-center gap-5">
              {links.map(({ name, path }, i) => (
                <Link
                  to={path}
                  key={i}
                  className="hover:text-purple-200 transition-colors"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </WrapperContainerComponet>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-[#E8E7F2] sticky top-0 z-50 shadow-sm">
        <WrapperContainerComponet>
          <div className="flex items-center justify-between gap-6 py-4">

            {/* Logo */}
            <h1 className="shrink-0">
              <Link to="/" className="inline-flex items-center">
                <img
                  src={logo}
                  alt="AVENIQ logo"
                  className="w-[145px] h-auto object-contain"
                />
              </Link>
            </h1>

            {/* Navigation */}
            <div className="flex-1 flex justify-end">
              <Navbar />
            </div>

            {/* Search */}
            <div className="shrink-0">
              <SearchBar className="flex-1 flex justify-end" />
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-5 shrink-0">
              {Object.values(loginWishlistCartIconsGroup).map((Icon, i) => (
                <button
                  key={i}
                  onClick={()=>{
                    if(i === 0){
                      navigate("/login")
                    }if(i === 1){
                      navigate("/WislistsPage")
                    }
                  }}
                  className="text-[#6545ED] hover:text-[#4325B8] hover:scale-110 transition-all duration-200"
                >
                  <Icon size={22} strokeWidth={1.8} />
                </button>
              ))}
            </div>

          </div>
        </WrapperContainerComponet>
      </header>
    </>
  );
};

export default Header;
