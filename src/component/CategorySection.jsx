import Category from "../assets//category//c-1.png";
import Category2 from "../assets/category//c-2.png";
import Category6 from "../assets/category/c-1.png";
import Category3 from "../assets/category/c-3.png";
import Category4 from "../assets/category/c-4.png";
import Category5 from "../assets/category/c-5.png";

const categories = [
  { id: 1, img: Category },
  { id: 2, img: Category2 },
  { id: 3, img: Category3 },
  { id: 4, img: Category4 },
  { id: 5, img: Category5 },
  { id: 6, img: Category6 },
];

export default function CategorySection() {
  const scrollData = [...categories, ...categories, ...categories];

  return (
    <section className="py-14 overflow-hidden">
      <div className=" mx-auto px-4 text-center">
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-infinite {
              display: flex;
              width: max-content;
              animation: scroll 30s linear infinite;
            }
            .animate-infinite:hover {
              animation-play-state: paused;
            }
          `}
        </style>

        <div className="relative flex overflow-hidden">
          <div className="animate-infinite py-6">
            {scrollData.map((item, index) => (
              <div
                key={index}
                className="mx-4 shrink-0 w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-transparent hover:border-[#F39C12] transition-all duration-300 shadow-md"
              >
                <img
                  src={item.img}
                  alt="Category"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <button
            className="px-10 py-2 rounded-2xl text-white font-bold uppercase tracking-widest text-sm transition transform hover:scale-105"
            style={{ backgroundColor: "#F39C12" }}
          >
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
