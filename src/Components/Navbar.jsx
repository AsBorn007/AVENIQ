
import { navmenuIcons } from "../Data/Static";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { shopping, home, contact, about } = navmenuIcons;

  const navMenus = [
    {
      menuName: "Home",
      pathUrl: "/",
      icon: home,
    },
    {
      menuName: "Shop",
      pathUrl: "/shop",
      icon: shopping,
    },
    
    {
      menuName: "About",
      pathUrl: "/about",
      icon: about,
    },
    {
      menuName: "Contact",
      pathUrl: "/contact",
      icon: contact,
    },
  ];

  return (
    <div>
      <nav className="flex items-center gap-8">

        {navMenus.map(({ menuName, pathUrl, icon: Icon }) => (
          <NavLink
            key={menuName}
            to={pathUrl}
            className={({ isActive }) =>
              `relative flex items-center gap-2 text-[14px] font-semibold transition-all duration-300
              ${
                isActive
                  ? "text-[#6545ED] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#6545ED]"
                  : "text-[#171D42] hover:text-[#6545ED]"
              }`
            }
          >
            <Icon size={17} strokeWidth={1.8} />
            {menuName}
          </NavLink>
        ))}

      </nav>
    </div>
  );
};

export default Navbar;