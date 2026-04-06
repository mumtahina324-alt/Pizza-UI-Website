import Tasty from "../assets/tasty.png";

export default function TastySection() {
  const brandRed = "#AC0A0A";
  const brandOrange = "#F39C12";

  return (
    <section className="py-12 md:py-22 bg-[#F9FAFB] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row items-center justify-end relative">
          <div className="relative w-full flex justify-center lg:justify-end lg:w-[50%] order-1 lg:order-2">
            {/* Decorative Red Circle */}
            <div
              className="absolute -top-7 right-4 md:-top-12 md:-right-12 w-16 h-16 md:w-28 md:h-28 rounded-full z-0"
              style={{ backgroundColor: brandRed }}
            ></div>

            <div className="relative z-10 overflow-hidden rounded-2xl max-w-62.5 sm:max-w-75 md:max-w-none w-full">
              <img
                src={Tasty}
                alt="Tasty Pizza"
                className="w-full h-auto object-cover min-h-60 md:min-h-90"
              />
            </div>
          </div>

          {/* LEFT SIDE: Floating Text Card */}
          <div className="w-full lg:w-[55%] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/4 z-20 -mt-10 lg:mt-0 px-2 lg:px-0 order-2 lg:order-1">
            <div className="bg-white p-5 md:py-8 rounded-[25px] shadow-xl border border-gray-50 relative flex flex-col items-center text-center">
              {/* Decorative Red Bar */}
              <div
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-2.5"
                style={{ backgroundColor: brandRed }}
              ></div>

              {/* Heading */}
              <h3 className="text-xl md:text-2xl font-extrabold mb-4 uppercase tracking-tight leading-tight italic">
                <span style={{ color: brandOrange }}>Daily</span>{" "}
                <span style={{ color: brandRed }}>Fresh</span>{" "}
                <span style={{ color: brandOrange }}>And</span>{" "}
                <span style={{ color: brandRed }}>Always Tasty</span>
              </h3>

              {/* Description */}
              <p className="text-gray-600 font-medium text-xs md:text-sm leading-relaxed mb-6 max-w-70 md:max-w-sm">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.Lorem
                Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
              </p>

              {/* Order Button */}
              <button
                className="px-8 py-2 text-white font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 uppercase text-xs shadow-lg"
                style={{ backgroundColor: brandRed }}
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
