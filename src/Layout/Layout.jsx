import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Header from "../Components/Header";

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <Outlet>{children}</Outlet>
      <Footer />
    </div>
  );
};

export default Layout;
