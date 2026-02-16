export default function WebsiteHurdles() {
  const hurdles = [
    {
      title: "YOUR WEBSITE IS TAKING\nLONGER THAN 3 SECONDS TO\nLOAD.",
      desc: `Statistically speaking, almost 50% of all visitors leave your website after three seconds if it hasn't loaded by then.`,
    },
    {
      title: "THE HEADLINE DOESN'T\nCLEARLY EXPLAIN WHAT\nYOU'RE DOING.",
      desc: `Potential customers don't immediately understand what makes your offer so valuable and therefore don't take the time to learn more about it.`,
    },
    {
      title: "THE DESIGN LOOKS\nOUTDATED.",
      desc: `The way visitors think about your website reflects how they think about your company. They lose trust if your website isn't modern in its design.`,
    },
    {
      title: "YOUR QUESTIONNAIRE IS NOT OPTIMIZED",
      desc: `Many potential participants drop out because the questionnaire contains too many open-ended questions or is not clearly structured.`,
    },
    {
      title: "TOO MUCH TEXT ON YOUR PAGE",
      desc: `Long texts are rarely read these days. If the content isn't presented attractively, visitors won't engage with your product or service.`,
    },
  ];

  return (
    <section className="relative bg-[#5b148a] text-white overflow-hidden pb-28">
      {/* ✅ Portfolio Collage Background */}
      <PortfolioCollage />

      {/* ✅ CONTENT STARTS AFTER COLLAGE */}
      <div className="relative z-10 pt-[700px]">
        {/* ✅ Heading */}
        <div className="text-center max-w-5xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-extrabold uppercase leading-tight">
            WHY YOUR CURRENT WEBSITE <br />
            GENERATES FEW INQUIRIES
          </h2>
        </div>

        {/* ✅ Cards Grid */}
        <div className="mt-20 max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-10">
          {hurdles.slice(0, 3).map((h, i) => (
            <HurdleCard key={i} data={h} />
          ))}
        </div>

        {/* ✅ Bottom 2 Cards */}
        <div className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-10 px-10">
          {hurdles.slice(3, 5).map((h, i) => (
            <HurdleCard key={i} data={h} />
          ))}
        </div>

        {/* ✅ Highlight Box */}
        <div className="mt-20 flex justify-center px-6">
          <div className="bg-[#f2eaff] text-black rounded-2xl flex items-center gap-6 px-10 py-8 max-w-4xl w-full shadow-xl border-l-[6px] border-green-500">
            <div className="text-green-500 font-extrabold text-5xl leading-none">
              5 <br />/200
            </div>

            <p className="text-lg font-medium leading-relaxed">
              <strong>These are just 5 of the more than 200 hurdles</strong> that
              exist on almost every company website! And the more of these
              hurdles you have, the fewer inquiries you'll receive.
            </p>
          </div>
        </div>

        {/* ✅ Final Statement */}
        <div className="mt-20 text-center max-w-4xl mx-auto px-6">
          <h3 className="text-2xl md:text-3xl font-extrabold uppercase leading-snug">
            THE CHANCES ARE HIGH THAT YOU ARE CURRENTLY FINDING <br />
            CUSTOMERS DESPITE YOUR WEBSITE, NOT BECAUSE OF YOUR WEBSITE.
          </h3>
        </div>
      </div>
    </section>
  );
}

/* ✅ Card Component */
function HurdleCard({ data }) {
  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-xl p-10 min-h-[340px] shadow-lg">
      {/* ✅ Icon Image Replace */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/06/Frame.svg"
        alt="icon"
        loading="lazy"
        className="w-14 mb-6"
      />

      {/* Title */}
      <h3 className="font-extrabold uppercase text-xl whitespace-pre-line leading-snug">
        {data.title}
      </h3>

      {/* Desc */}
      <p className="mt-6 text-white/70 leading-relaxed text-lg">
        {data.desc}
      </p>
    </div>
  );
}

/* ✅ Portfolio Collage Background */
function PortfolioCollage() {
  const columns = [
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-2-1-0.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-2-2-0.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-2-3-0.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-2-4-0.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-2-5-0.webp",
  ];

  return (
    <div
      className="
        absolute
        top-0
        left-0
        w-full
        h-[650px]
        rotate-[15deg]
        flex
        gap-6
        overflow-hidden
        opacity-90
      "
    >
      {columns.map((src, i) => (
        <div key={i} className="w-1/5 overflow-hidden">
          <img
            src={src}
            alt="portfolio"
            loading="lazy"
            className={`w-full h-[1100px] object-cover ${
              i % 2 === 0 ? "animate-scrollUp" : "animate-scrollDown"
            }`}
          />
        </div>
      ))}

      {/* ✅ TOP + BOTTOM Fade */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-b
          from-[#5b148a]
          via-transparent
          to-[#5b148a]
        "
      />
    </div>
  );
}
