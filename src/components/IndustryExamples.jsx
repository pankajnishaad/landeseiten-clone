import React from "react";

export default function IndustryExamples() {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Background Portfolio Collage */}
      <div className="absolute top-0 left-0 w-full h-[420px] overflow-hidden">
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750643-1-scaled.webp"
          alt="portfolio collage"
          className="w-full h-full object-cover opacity-90"
        />

        {/* Fade Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/80 to-white" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-[260px] pb-20 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#12002b] leading-tight">
          FIND EXAMPLES <br />
          FROM YOUR INDUSTRY
        </h2>

        {/* Dropdown Button */}
        <div className="mt-8">
          <button className="px-8 py-3 rounded-xl bg-[#4b007d] text-white font-semibold shadow-lg hover:scale-105 transition">
            Click here for all industries
          </button>
        </div>

        {/* Tablet Showcase */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
          {/* Tablet 1 */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/06/32_Reisen_Africascout.webp"
            alt="example 1"
            className="industry-tablet"
          />

          {/* Tablet 2 */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/06/09_Digitalisierung_Feel-Good-IT.webp"
            alt="example 2"
            className="industry-tablet"
          />

          {/* Tablet 3 */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/10/01_Agenturen_Rang1.webp"
            alt="example 3"
            className="industry-tablet"
          />
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-16">
          <button className="px-12 py-4 rounded-xl bg-[#2ea879] text-white font-bold text-lg shadow-md hover:scale-105 transition">
            Free initial consultation
          </button>
        </div>
      </div>
    </section>
  );
}
