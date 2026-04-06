import { Star } from "lucide-react";
import { customerData } from "../data/customerData"; // পাথটি আপনার ফোল্ডার অনুযায়ী চেক করে নিন

const brandRed = "#DC2626";
const brandOrange = "#F39C12";

export default function CustomerSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider italic">
          <span style={{ color: brandRed }}>What Our</span>
          <span style={{ color: brandOrange }}> Customers Say?</span>
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Real feedback from the people who enjoy our pizza every day.
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative flex overflow-hidden group">
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-300px * ${customerData.length} - 1.5rem * ${customerData.length})); }
            }
            .animate-scroll {
              display: flex;
              width: max-content;
              animation: scroll 45s linear infinite;
              gap: 1.5rem;
            }
            .group:hover .animate-scroll {
              animation-play-state: paused;
            }
          `}
        </style>

        {/* Testimonial Track (Duplicated for Seamless Loop) */}
        <div className="animate-scroll">
          {[...customerData, ...customerData].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-70 md:w-75 bg-white rounded-[25px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < item.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-gray-200 text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase text-gray-300">
                    Verified
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{item.text}"
                </p>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
                />
                <div>
                  <h4
                    className="font-bold text-[11px] md:text-xs uppercase"
                    style={{ color: brandRed }}
                  >
                    {item.name}
                  </h4>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
