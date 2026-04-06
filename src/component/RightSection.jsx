const cardData = [
  { id: "01", title: "Fresh Food" },
  { id: "02", title: "Dinner Meals" },
  { id: "03", title: "Classic Menu" },
  { id: "04", title: "Chef Special" },
  { id: "05", title: "PASTA & PIZZA" },
  { id: "06", title: "Vegan Dishes" },
];

const RightSection = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cardData.map((item) => (
        <div
          key={item.id}
          className="bg-[#3D4752] px-2 py-7 rounded-2xl flex flex-col items-start gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="bg-[#AC0A0A] text-white text-xs font-bold px-2 py-1 rounded-full">
              {item.id}
            </span>
            <h3 className="text-[#F39C12] font-black uppercase text-md italic">
              {item.title}
            </h3>
          </div>
          <p className="text-gray-300 text-[10px] leading-relaxed">
            Ut Enim Ad Minim Veniam, Quis Nostrud Exercitation Ullamco Laboris
            Nisi Ut Aliquip Ex Ea Commodo Consequat.
          </p>
          <button className="bg-[#F39C12] mt-4 text-white text-[10px] font-bold px-4 py-2 rounded-md uppercase hover:scale-105 transition">
            Learn More
          </button>
        </div>
      ))}
    </div>
  );
};

export default RightSection;
