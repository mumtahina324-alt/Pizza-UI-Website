import FastFood from "../assets/fastfood.png";

const FastfoodSection = () => {
  const brandRed = "#AC0A0A";
  const brandOrange = "#F39C12";

  return (
    <section
      className="
        relative w-full min-h-125 sm:min-h-150 md:min-h-screen
        bg-cover bg-no-repeat 
        bg-position-[80%_center] md:bg-center
        flex items-center
      "
      style={{
        backgroundImage: `url(${FastFood})`,
      }}
    >
      {/* Content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10 py-12 md:py-20">
        <div className="w-full md:w-3/5 flex flex-col items-start gap-3 sm:gap-4">
          {/* Subtitle */}
          <h4 className="text-white text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.25em] uppercase">
            Must-Try American Foods
          </h4>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black italic uppercase leading-tight">
            <span style={{ color: brandOrange }}>Fast</span>{" "}
            <span style={{ color: brandRed }}>Food</span>
          </h2>

          {/* Description */}
          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-full sm:max-w-md leading-relaxed">
            You're gonna need two hands to hold our toasted buns. Our fresh,
            juicy pizza are served up medium-well with a side of fries and a
            whole lot of flavor.
          </p>

          {/* Button */}
          <button
            className="
              mt-3 sm:mt-4
              px-6 sm:px-8 md:px-12
              py-2.5 md:py-3
              text-white font-bold rounded-xl md:rounded-2xl
              text-xs sm:text-sm tracking-widest uppercase
              transition transform hover:scale-105 active:scale-95
            "
            style={{ backgroundColor: brandRed }}
          >
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default FastfoodSection;
