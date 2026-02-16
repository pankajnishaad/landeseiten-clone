import { useState } from "react";

export default function Experiences() {
  const testimonials = [
    {
      video: "https://player.vimeo.com/video/904424490",
      thumb:
        "https://landeseiten.de/wp-content/uploads/2025/08/Frame-1618874987.webp",
      quote: `"My sales have increased fivefold in just 3 months thanks to the website."`,
      name: "— Patrick Häfner",
    },
    {
      video: "https://player.vimeo.com/video/904426040",
      thumb:
        "https://landeseiten.de/wp-content/uploads/2025/08/Frame-1618874987-1.webp",
      quote: `"Since the new website went online, I regularly receive qualified inquiries."`,
      name: "— Karen Wittel",
    },
    {
      video: "https://player.vimeo.com/video/1127532176",
      thumb: "https://landeseiten.de/wp-content/uploads/2025/10/4-2.webp",
      quote: `"Thanks to the landing page, we were able to increase inquiries per day tenfold."`,
      name: "— Jochen Schanbacher",
    },
  ];

  return (
    <section className="relative bg-white text-black py-28 overflow-hidden">
      {/* Background Image */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750906-scaled.webp"
        alt="bg"
        loading="lazy"
        className="absolute top-0 left-0 w-full opacity-20 -z-10"
      />

      {/* Heading */}
      <div className="text-center max-w-5xl mx-auto px-6">
        <h2 className="text-5xl font-extrabold uppercase whitespace-nowrap">
          Experiences with{" "}
          <span className="relative inline-block">
            Landeseiten.de
            <span className="absolute left-0 bottom-[-10px] w-full h-[6px] bg-[#7c3aed] rounded-full" />
          </span>
        </h2>
      </div>

      {/* Top Divider Lines Only */}
      

      {/* Videos Grid */}
      <div className="mt-20 grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto px-10">
        {testimonials.map((t, i) => (
          <VideoCard key={i} data={t} />
        ))}
      </div>

      {/* Button + Bottom Divider Icon */}
      <div className="mt-20 flex flex-col items-center gap-6">
        {/* Button */}
        <a
          href="https://landeseiten.de/erfahrungen/"
          className="bg-[#2ec4b6] px-10 py-4 rounded-xl font-semibold text-white shadow-lg transition hover:scale-105"
        >
          About the case studies
        </a>

        {/* Bottom Divider with Icon */}
        <div className="hidden md:flex justify-center items-center gap-6 mt-4">
          {/* Left Line */}
          <img
            loading="lazy"
            src="https://landeseiten.de/wp-content/uploads/2025/05/Line-57.svg"
            alt="line-left"
            className="w-[200px] lg:w-[320px]"
          />

          {/* Center Icon */}
          <img
            loading="lazy"
            src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-1618875876.svg"
            alt="bottom-icon"
            className="w-10 h-10"
          />

          {/* Right Line */}
          <img
            loading="lazy"
            src="https://landeseiten.de/wp-content/uploads/2025/05/Line-58.svg"
            alt="line-right"
            className="w-[200px] lg:w-[320px]"
          />
        </div>
      </div>
    </section>
  );
}

/* ✅ Video Card Component */
function VideoCard({ data }) {
  const [play, setPlay] = useState(false);

  return (
    <div className="rounded-3xl overflow-hidden shadow-xl border bg-white">
      {/* Video Area */}
      <div className="relative w-full h-[240px] bg-black">
        {!play ? (
          <>
            {/* Thumbnail */}
            <img
              src={data.thumb}
              alt="thumb"
              loading="lazy"
              className="w-full h-full object-cover"
            />

            {/* Play Button */}
            <button
              onClick={() => setPlay(true)}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/80 flex items-center justify-center hover:scale-110 transition">
                ▶
              </div>
            </button>
          </>
        ) : (
          <iframe
            src={data.video}
            title="Vimeo Player"
            allow="autoplay; fullscreen"
            className="w-full h-full"
          />
        )}
      </div>

      {/* Quote */}
      <div className="p-8">
        <p className="text-gray-700 italic leading-relaxed">{data.quote}</p>
        <p className="mt-4 font-bold">{data.name}</p>
      </div>
    </div>
  );
}
