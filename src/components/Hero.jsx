import React from "react";

export default function Hero() {
  const features = [
    {
      icon: "https://landeseiten.de/wp-content/uploads/2025/05/Frame.svg",
      text: "We will work with you to develop a marketing concept that turns visitors into inquiries.",
    },
    {
      icon: "https://landeseiten.de/wp-content/uploads/2025/05/Frame-1.svg",
      text: "We write compelling sales copy that resonates deeply with your target audience.",
    },
    {
      icon: "https://landeseiten.de/wp-content/uploads/2025/05/Frame-2.svg",
      text: "We create a custom web design that presents your company in the best light.",
    },
    {
      icon: "https://landeseiten.de/wp-content/uploads/2025/05/Frame-3.svg",
      text: "We take care of technical development and support your website until launch.",
    },
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="
          relative
          px-24
          pt-14
          grid
          lg:grid-cols-2
          gap-10
          items-start
          overflow-hidden
        "
      >
        {/* ================= LEFT COLUMN ================= */}
        <div className="flex flex-col gap-12 relative z-10">
          {/* Heading */}
          <div className="w-520px">
            <h1 className="m-0 p-0 text-[45px] leading-[1.05] font-extrabold uppercase text-white">
              FINALLY, A WEBSITE THAT <br />
              TURNS VISITORS INTO <br />
              <span className="relative inline-block">
                INQUIRIES
                <span className="absolute left-0 bottom-[-10px] w-full h-[6px] bg-[#7c3aed] rounded-full" />
              </span>
            </h1>

            <p className="mt-10 text-lg leading-relaxed text-white/90">
              We will create a modern, sales-driven website for you <br />
              that not only makes an impression but also convinces your visitors
              to send you an inquiry.
            </p>

            <div className="mt-10">
              <a
                href="#"
                className="
                  inline-block
                  bg-[#2ec4b6]
                  px-10
                  py-4
                  rounded-xl
                  font-semibold
                  text-white
                  transition
                  hover:scale-105
                  shadow-lg
                "
              >
                Free initial consultation
              </a>
            </div>
          </div>

          {/* ✅ FEATURES INSIDE COLUMN 1 BOTTOM */}
          <div className="grid grid-cols-2 gap-8 max-w-[580px] mt-24">
            {features.map((f, i) => (
              <div
                key={i}
                className="
                  bg-gradient-to-b from-[#3a0561] to-[#2b0249]
                  border border-purple-400/40
                  rounded-3xl p-8 shadow-lg
                "
              >
                <img
                  src={f.icon}
                  alt="icon"
                  className="w-12 mb-4 transition hover:scale-125"
                />
                <p className="text-white/90 text-[15px] leading-relaxed">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="relative h-[950px] flex justify-end">
          {/* Portfolio Background */}
          <PortfolioCollage />

          {/* Video Macbook Bottom Overlay */}
          <div className="absolute bottom-[-40px] right-0 z-20 flex justify-center w-full">
            <div className="relative w-[520px]">
              {/* Mac Frame */}
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/10/mack-screen-top.webp"
                alt="mac frame"
                className="w-full block"
              />

              {/* Video Inside */}
              <div
                className="
                  absolute
                 top-[46px]
    left-[48px]     
    w-[435px]       
    h-[255px] 
                  rounded-xl
                  overflow-hidden
                  bg-black
                "
              >
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source
                    src="https://www.w3schools.com/html/mov_bbb.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>

              {/* Bottom Frame */}
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/10/mack-book-bottom.webp"
                alt="mac bottom"
                className="w-full -mt-2"
              />

              {/* Platform */}
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/05/Group.svg"
                alt="platform"
                className="w-[80%] mx-auto -mt-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <Stats />
    </>
  );
}

/* ================= PORTFOLIO COLLAGE ================= */
function PortfolioCollage() {
  const columns = [
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-2-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-3.webp",
  ];

  return (
    <div
      className="
        absolute
        right-[-140px]
        top-[-220px]
        w-[760px]
        h-[1250px]
        rotate-[15deg]
        flex
        gap-8
        overflow-hidden
      "
    >
      {columns.map((src, i) => (
        <div key={i} className="w-1/3 overflow-hidden">
          <img
            src={src}
            alt="portfolio"
            className={`
              w-full
              h-[2000px]
              object-cover
              ${i === 1 ? "animate-scrollDown" : "animate-scrollUp"}
            `}
          />
        </div>
      ))}

      {/* Bottom Fade Only */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          h-[320px]
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[#5b148a]
          opacity-95
          pointer-events-none
        "
      />
    </div>
  );
}

/* ================= STATS SECTION ================= */
function Stats() {
  const stats = [
    { num: "+300", label: "Websites per year" },
    { num: "4.9", label: "Stars on Google", stars: true },
    { num: "+20", label: "permanent\nemployees" },
  ];

  return (
    <section className="mt-36 px-12 pb-28">
      <div className="grid md:grid-cols-3 gap-14 text-center">
        {stats.map((s, i) => (
          <div key={i} className="flex justify-center">
            <div className="w-64 h-64 rounded-full border-[5px] border-purple-400/30 flex flex-col justify-center items-center shadow-lg">
              <h2 className="text-5xl font-extrabold text-white">{s.num}</h2>

              {s.stars && (
                <img
                  src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-4-1.svg"
                  alt="stars"
                  className="w-28 mt-3"
                />
              )}

              <p className="mt-4 text-white/80 text-sm whitespace-pre-line">
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
