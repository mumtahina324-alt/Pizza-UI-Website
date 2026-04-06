import LeftSection from "./LeftSection";
import RightSection from "./RightSection";

const BigSection = () => {
  return (
    // min-h-screen remove kore h-auto kora hoyeche jate content onujayi height hoy
    <section className="bg-black py-16 lg:py-24 px-4 sm:px-6 lg:px-10 h-auto flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-12">
          {/* LEFT SIDE: Pizza Images */}
          <div className="w-full xl:w-1/2 flex justify-center">
            <LeftSection />
          </div>

          {/* RIGHT SIDE: Information Cards */}
          <div className="w-full xl:w-1/2">
            <RightSection />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BigSection;
