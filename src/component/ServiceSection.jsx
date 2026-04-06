import PizzaImg from "../assets/service.png";

const ServiceSection = () => {
  return (
    <section className="bg-[#F4F7F9] py-16 md:py-30 px-6 flex items-center justify-center overflow-hidden">
      <div className="max-w-6xl w-full relative">
        <div className="absolute  md:-top-12 md:-left-4 w-16 h-16 md:w-24 md:h-24 bg-[#F39C12] rounded-full z-0 opacity-80"></div>

        <div className="relative flex flex-col md:flex-row items-center md:items-end justify-center">
          <div className="w-full md:w-[60%] relative z-10 flex-shrink-0">
            <div className="absolute top-23 left-70 w-[90%] h-[200px] md:h-[350px] bg-[#AC0A0A] -z-10 hidden md:block rounded-sm"></div>

            <div className="shadow-2xl overflow-hidden ">
              <img
                src={PizzaImg}
                alt="Delicious Pizza"
                className="w-full h-auto object-cover block rounded-[10px]"
              />
            </div>
          </div>

          <div className="w-full md:w-[45%] md:-ml-30 z-20 mt-[-18px] md:mt-[-110px] md:translate-y-12 md:-mb-8 flex-shrink-0">
            <div className="bg-white p-8 md:p-12 rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center flex flex-col items-center border border-gray-100">
              <h2 className="text-[#F39C12] text-2xl md:text-3xl font-black mb-5 italic uppercase tracking-wider">
                Service
              </h2>

              <p className="text-gray-600 text-sm md:text-sm leading-relaxed mb-8 text-center font-medium">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>

              <button className="bg-[#F39C12] hover:bg-[#e68a00] hover:scale-105 active:scale-95 text-white font-bold py-3 px-12 rounded-xl transition-all duration-300 shadow-lg uppercase text-xs tracking-widest">
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
