import Big from "../assets/Group 40.png";

const LeftSection = () => {
  return (
    <div className="relative flex items-center justify-center w-full">
      {/* max-w-lg ba max-w-xl use korle image control e thakbe */}
      <div className="relative z-10 w-full max-w-lg lg:max-w-xl">
        <img
          src={Big}
          alt="Main Pizza"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default LeftSection;
