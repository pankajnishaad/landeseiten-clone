import { useState } from "react";

export default function CustomersWebsites() {
  const slides = [
    {
      before: "https://landeseiten.de/wp-content/uploads/2025/05/image-4.webp",
      after: "https://landeseiten.de/wp-content/uploads/2025/05/image-1-1.webp",
    },
    {
      before:
        "https://landeseiten.de/wp-content/uploads/2025/09/INNVOLT-GmbH-Co-KG-1.webp",
      after:
        "https://landeseiten.de/wp-content/uploads/2025/09/Photovoltaikanlagen-in-Passau-INNVOLT-2.webp",
    },
    {
      before:
        "https://landeseiten.de/wp-content/uploads/2025/09/Home-Impossible-Security.webp",
      after:
        "https://landeseiten.de/wp-content/uploads/2025/09/Menschliche-Sicherheitsluecken-schliessen-Impossible-Security.webp",
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section className="relative w-full bg-[#3a005c] py-24 overflow-hidden">
      {/* Floating Ellipse Background */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/10/Ellipse-570.webp"
        className="absolute top-[-200px] left-[-250px] w-[600px] opacity-30 animate-floatSlow"
        alt=""
      />

      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Circles-3.svg"
        className="absolute bottom-[80px] right-[120px] w-[250px] opacity-40 animate-floatFast"
        alt=""
      />

      {/* Heading */}
      <div className="text-center text-white mb-14">
        <p className="text-sm opacity-80">Before vs. After</p>
        <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
          OUR CUSTOMERS&apos; WEBSITES
        </h2>
      </div>

      {/* Carousel */}
      <div className="relative max-w-6xl mx-auto flex items-center justify-center gap-8">
        {/* Left Button */}
        <button
          onClick={() =>
            setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
          }
          className="absolute left-0 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition"
        >
          ←
        </button>

        {/* Slides */}
        <div className="flex gap-8 items-center justify-center">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden shadow-xl transition-all duration-500 
              ${
                index === active
                  ? "scale-110 z-20 opacity-100"
                  : "scale-90 opacity-40"
              }`}
            >
              {/* Image Compare */}
              <div className="relative w-[320px] h-[420px] bg-black">
                <img
                  src={slide.before}
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="before"
                />
                <img
                  src={slide.after}
                  className="absolute inset-0 w-1/2 h-full object-cover border-r-4 border-purple-500"
                  alt="after"
                />

                {/* Labels */}
                <span className="absolute top-3 left-3 bg-purple-700 text-white px-3 py-1 text-xs rounded-full">
                  VORHER
                </span>
                <span className="absolute top-3 right-3 bg-purple-700 text-white px-3 py-1 text-xs rounded-full">
                  NACHHER
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={() =>
            setActive((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
          }
          className="absolute right-0 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition"
        >
          →
        </button>
      </div>
    </section>
  );
}
