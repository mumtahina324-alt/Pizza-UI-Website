import iconData from "../data/iconData";
export default function IconSection() {
  return (
    <section className="py-16 px-4" style={{ backgroundColor: "#F39C12" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left md:text-left">
          {iconData.map((item) => (
            <div key={item.id} className="flex flex-col items-start space-y-4">
              {/* ICON CONTAINER */}
              <div className="mb-2">
                {/* If using SVGs, ensure the stroke/fill is set to #AC0A0A 
                  or use an <img> tag as shown below 
                */}
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                  style={{
                    filter:
                      "brightness(0) saturate(100%) invert(11%) sepia(91%) saturate(5437%) hue-rotate(354deg) brightness(88%) contrast(106%)",
                  }}
                  /* The filter above converts black icons to #AC0A0A */
                />
              </div>

              {/* TEXT CONTENT */}
              <h3 className="text-[19px] font-black text-black uppercase tracking-tight">
                {item.title}
              </h3>

              <p className="text-black text-sm leading-relaxed font-medium opacity-90">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
