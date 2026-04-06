import DeliveryImg from "../assets/delivery .png";
import Delivery2 from "../assets/delivery2.png";

const DeliverySection = () => {
  const brandRed = "#AC0A0A";
  const brandOrange = "#F39C12";

  return (
    <section className="relative py-24 lg:py-40 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-center">
          {/* LEFT SIDE: Image Composition */}
          <div className="relative z-20 flex justify-center items-center lg:mr-[-120px]">
            {/* Main Circle - Extra Thick White Border (Added border-white) */}
            <div
              className="relative w-72 h-72 md:w-[480px] md:h-[480px] rounded-full overflow-hidden shadow-2xl"
              style={{ backgroundColor: brandOrange }}
            >
              <img
                src={DeliveryImg}
                alt="Delivery Man"
                className="w-full h-full object-cover object-top scale-110 translate-y-6"
              />
            </div>

            {/* Small Pizza Image - Thicker White Border */}
            <div className="absolute -bottom-18 -left-10 z-30 w-30 h-30 md:w-50 md:h-50 overflow-hidden animate-bounce-slow">
              <img
                src={Delivery2}
                alt="Pizza"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 rounded-full border-[4px]"
                style={{ borderColor: brandRed }}
              ></div>
            </div>
          </div>

          {/* RIGHT SIDE: Service Card - Pushed Further Down for Desktop */}
          <div className="w-full lg:w-[700px] mt-[-40px] lg:mt-0 z-10 lg:translate-y-24">
            <div className="bg-white pt-24 pb-12 px-8 md:pt-20 md:pb-16 md:px-12 lg:pl-[100px] rounded-[20px] shadow-xl border border-gray-50 flex flex-col items-center lg:items-center text-center lg:text-center">
              {/* Heading */}
              <h2
                className="text-2xl md:text-4xl font-black mb-6 uppercase tracking-tight italic"
                style={{ color: brandOrange }}
              >
                Delivery Service
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-10 font-medium max-w-md">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.Lorem
                Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy .
              </p>

              {/* Read More Button */}
              <button
                className="px-14 py-2 text-white font-bold rounded-2xl transition transform hover:scale-105 active:scale-95 uppercase text-sm md:text-base shadow-lg"
                style={{ backgroundColor: brandOrange }}
              >
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 4s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default DeliverySection;
