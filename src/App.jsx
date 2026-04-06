import { useReducer } from "react";
import BigSection from "./component/BigSection";
import CategorySection from "./component/CategorySection";
import CustomerSection from "./component/CustomerSection";
import DeliverySection from "./component/DeliverySection";
import FastfoodSection from "./component/FastfoodSection";
import Footer from "./component/Footer";
import HeroSection from "./component/HeroSection";
import IconSection from "./component/IconSection";
import MenuSection from "./component/MenuSection";
import NavBarSection from "./component/NavBarSection";
import ServiceSection from "./component/ServiceSection";
import TastySection from "./component/TastySection";
import { CartContext } from "./context/index";
import { cartReducer } from "./reducer/cartReducer";

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      <div>
        <NavBarSection />
        <HeroSection />
        <IconSection />
        <CategorySection />
        <TastySection />
        <BigSection />
        <ServiceSection /> {/*pore kaj korte hobe*/}
        <MenuSection />
        <FastfoodSection />
        <DeliverySection />
        <CustomerSection />
        <Footer />
      </div>
    </CartContext.Provider>
  );
}
