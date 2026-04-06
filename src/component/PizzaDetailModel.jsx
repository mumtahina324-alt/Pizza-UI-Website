import { ShoppingBasket, Star, X } from "lucide-react";

const PizzaDetailModal = ({ pizza, onClose, onAddToCart }) => {
  if (!pizza) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-black/80 flex items-center justify-center p-4">
      {/* Modal Box */}
      <div className="bg-white w-full max-w-md rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4">
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="flex justify-center mb-4">
          <img
            src={pizza.img}
            alt={pizza.name}
            className="w-40 h-40 object-contain"
          />
        </div>

        {/* Info */}
        <h2 className="text-xl font-bold text-center">{pizza.name}</h2>

        <p className="text-center mt-4 text-black text-sm font-normal">
          ${pizza.tittle}
        </p>

        <p className="text-center text-red-600 font-bold">${pizza.price}</p>

        {/* Rating */}
        <div className="flex justify-center items-center gap-1 mt-2">
          {[...Array(pizza.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          ))}
          <span className="text-sm text-gray-500">({pizza.reviews})</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6 sticky bottom-0 bg-white pt-4">
          <button
            onClick={() => onAddToCart(pizza)}
            className="flex-1 bg-orange-500 text-white py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <ShoppingBasket className="w-4 h-4" />
            Add to Cart
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaDetailModal;
