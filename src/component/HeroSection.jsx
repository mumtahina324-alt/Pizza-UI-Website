import Hero from "../assets/hero.png";
import Leaf from "../assets/leaf-1.png";
import Leaf2 from "../assets/leaf-2.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-8 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* LEFT CONTENT (Text & Buttons) */}

          <div className="flex-1 text-center lg:text-left z-20 order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-black uppercase italic tracking-tighter px-2 sm:px-0">
              <span style={{ color: "#F39C12" }}>Handmade</span> With An <br />
              Extra Pinch Of <span style={{ color: "#AC0A0A" }}>Love</span>
            </h1>

            <p
              className="mt-3 md:mt-4 text-sm md:text-lg font-bold tracking-wide"
              style={{ color: "#AC0A0A" }}
            >
              Vegetarian Pizza With Thin Crust
            </p>

            <p className="mt-4 text-gray-500 max-w-lg mx-auto lg:mx-0 text-xs md:text-base leading-relaxed px-4 sm:px-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 px-4 sm:px-0">
              <button
                className="w-full sm:w-auto px-10 py-3.5 text-white font-bold rounded-xl transition transform hover:scale-105 active:scale-95 uppercase text-sm shadow-lg shadow-red-200"
                style={{ backgroundColor: "#AC0A0A" }}
              >
                Order Now
              </button>
              <button
                className="w-full sm:w-auto px-10 py-3.5 font-bold rounded-xl border-2 transition transform hover:bg-gray-50 active:scale-95 uppercase text-sm"
                style={{ borderColor: "#AC0A0A", color: "#000" }}
              >
                View More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE SECTION with Leaves */}
          {/* order-1 lg:order-2 মোবাইলে ইমেজ উপরে, ডেস্কটপে ডানে দেখাবে */}
          <div className="flex-1 relative flex justify-center items-center z-10 order-1 lg:order-2 w-full mt-6 mb-10 md:my-0">
            <div className="relative w-full max-w-70 sm:max-w-md md:max-w-lg">
              {/* Main Pizza Image */}
              <img
                src={Hero}
                alt="Delicious Pizza"
                className="w-full h-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.2)] animate-fade-in z-10 relative"
              />

              {/* Floating Basil Leaves - Mobile এও ভিজিবল */}

              {/* Top-Left Leaf: মোবাইলে কিছুটা উপরে ও বামে, ডেস্কটপে আরও দূরে */}
              <img
                src={Leaf}
                className="absolute -top-10 -left-6 md:-top-16 md:-left-12 w-12 md:w-20 h-auto rotate-12 pointer-events-none z-0 "
                alt="leaf decor"
              />

              {/* Bottom-Right Leaf: মোবাইলে পিৎজার নিচে থেকে বের হবে */}
              <img
                src={Leaf2}
                className="absolute -bottom-6 -right-10 md:-bottom-10 md:-right-20 w-14 md:w-24 h-auto -rotate-90 pointer-events-none z-0 "
                alt="leaf decor"
              />

              {/* Top-Right Leaf: ছোট পাতা */}
              <img
                src={Leaf}
                className="absolute top-0 right-0 w-8 md:w-14 h-auto md:block rotate-90 pointer-events-none z-0"
                alt="leaf decor"
              />

              {/* Bottom-Left Leaf: ছোট পাতা */}
              <img
                src={Leaf2}
                className="absolute bottom-10 -left-10 w-10 md:w-16 h-auto md:block rotate-120 pointer-events-none z-0"
                alt="leaf decor"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Leaves - Fixed positions */}

      <img
        src={Leaf}
        className="absolute top-20 left-10 w-12  pointer-events-none"
        alt=""
      />

      <img
        src={Leaf2}
        className="absolute bottom-20 left-14 w-16  rotate-90 pointer-events-none"
        alt=""
      />
    </section>
  );
}
