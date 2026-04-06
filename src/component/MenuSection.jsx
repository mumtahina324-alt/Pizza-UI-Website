import { Heart, ShoppingBasket, Star } from "lucide-react";
import { useContext, useState } from "react";
import { CartContext } from "../context/index";
import { menuData } from "../data/menuData";
import PizzaDetailModal from "./PizzaDetailModel";

const MenuSection = () => {
  const brandRed = "#AC0A0A";
  const brandOrange = "#F39C12";

  const { dispatch } = useContext(CartContext);

  const [selectedPizza, setSelectedPizza] = useState(null);

  const handleOpen = (pizza) => {
    setSelectedPizza(pizza);
  };

  const handleClose = () => {
    setSelectedPizza(null);
  };

  const handleAddToCart = (pizza) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: pizza,
    });
    setSelectedPizza(null);
  };

  return (
    <section className="py-20 px-4" style={{ backgroundColor: brandOrange }}>
      <div className="max-w-7xl mx-auto">
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuData.map((pizza) => (
            <div
              key={pizza.id}
              onClick={() => handleOpen(pizza)} // 🔥 CLICK HERE
              className="bg-white rounded-[30px] p-5 shadow-xl relative group cursor-pointer"
            >
              {/* Heart */}
              <button className="absolute top-5 right-5 z-10">
                <Heart className="w-5 h-5 text-gray-300 hover:fill-red-600" />
              </button>

              {/* Image */}
              <div className="flex justify-center mb-4 pt-4">
                <img
                  src={pizza.img}
                  alt={pizza.name}
                  className="w-40 h-40 object-contain group-hover:scale-110 transition"
                />
              </div>

              {/* Info */}
              <h3 className="font-black text-lg">{pizza.name}</h3>
              <p style={{ color: brandRed }}>${pizza.price}</p>

              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-1">
                  {[...Array(pizza.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#F39C12]" />
                  ))}
                  <span className="text-xs">({pizza.reviews})</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation(); // 🔥 prevent modal open
                    handleAddToCart(pizza);
                  }}
                  className="p-2 rounded-lg text-white"
                  style={{ backgroundColor: brandOrange }}
                >
                  <ShoppingBasket className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        <PizzaDetailModal
          pizza={selectedPizza}
          onClose={handleClose}
          onAddToCart={handleAddToCart}
        />
      </div>
    </section>
  );
};

export default MenuSection;
