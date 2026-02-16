import { useEffect, useRef, useState } from "react";

export default function Process() {
  const steps = [
    {
      step: "STEP 1",
      title: "KICK-OFF",
      img: "https://landeseiten.de/wp-content/uploads/2025/05/image-8-2.webp",
    },
    {
      step: "STEP 2",
      title: "YOUR NEW WEBSITE CONCEPT",
      img: "https://landeseiten.de/wp-content/uploads/2025/05/Thumbnail_LS-Podcast_Felix.webp",
    },
    {
      step: "STEP 3",
      title: "YOUR CUSTOM DESIGN",
      img: "https://landeseiten.de/wp-content/uploads/2025/05/image-9.webp",
    },
    {
      step: "STEP 4",
      title: "DEVELOPMENT AND LAUNCH",
      img: "https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750909-scaled.webp",
    },
  ];

  const [visibleSteps, setVisibleSteps] = useState([]);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleSteps((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3 }
    );

    refs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-[#3b005c] py-24 px-6 relative overflow-hidden">
      {/* Heading */}
      <div className="max-w-6xl mx-auto flex items-start justify-between gap-6">
        <h2 className="text-white font-extrabold text-4xl md:text-5xl leading-tight max-w-xl">
          YOUR NEW WEBSITE FROM <br />
          LANDESEITEN.DE IN 4 STEPS
        </h2>

        {/* Time Commitment Box */}
        <div className="flex items-center gap-4 bg-[#4b1170] px-6 py-4 rounded-xl shadow-lg">
          <div className="bg-green-500 text-white font-bold rounded-xl px-4 py-3 text-center">
            <p className="text-2xl">2.5</p>
            <p className="text-xs uppercase">Hours</p>
          </div>
          <p className="text-white text-sm font-semibold uppercase">
            Your <br /> Time Commitment
          </p>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 relative">
        {steps.map((item, index) => (
          <div
            key={index}
            ref={(el) => (refs.current[index] = el)}
            data-index={index}
            className={`relative rounded-2xl overflow-hidden shadow-xl border border-white/10
              transform transition-all duration-700 ease-out
              ${
                visibleSteps.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              }
            `}
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              className="w-full h-[260px] object-cover opacity-70"
            />

            {/* Step Badge */}
            <span className="absolute top-4 right-4 bg-white/20 text-white text-xs font-bold px-4 py-1 rounded-lg">
              {item.step}
            </span>

            {/* Title */}
            <h3 className="absolute bottom-4 left-4 text-white font-bold text-lg uppercase">
              {item.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Bottom Note Box */}
      <div className="max-w-4xl mx-auto mt-16 bg-white rounded-xl flex items-center gap-4 px-6 py-5 shadow-lg">
        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-500/20">
          ✅
        </div>
        <p className="text-gray-700 text-sm md:text-base">
          By the way: We'll also show you how to become more visible to your
          target audience and get more visitors to your website.
        </p>
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-8">
        <button className="bg-green-500 hover:bg-green-600 transition text-white font-semibold px-10 py-4 rounded-xl shadow-lg">
          Free initial consultation
        </button>
      </div>
    </section>
  );
}
