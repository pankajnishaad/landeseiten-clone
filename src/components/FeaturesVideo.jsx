export default function FeaturesVideo() {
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
    <section className="mt-32 px-12 grid lg:grid-cols-2 gap-20 items-center">
      
      {/* ================= LEFT FEATURES ================= */}
      <div className="grid grid-cols-2 gap-10">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-gradient-to-b from-[#3a0561] to-[#2b0249]
            border border-purple-400/40 rounded-3xl p-10 shadow-lg"
          >
            {/* Icon Hover Only */}
            <img
              src={f.icon}
              alt="icon"
              loading="lazy"
              className="w-12 mb-6 transition hover:scale-125"
            />

            <p className="text-white/90 text-sm leading-relaxed">
              {f.text}
            </p>
          </div>
        ))}
      </div>

      {/* ================= RIGHT VIDEO MACBOOK ================= */}
      <div className="relative flex justify-center items-center">

        {/* Wrapper (Prevents Layout Break) */}
        <div className="relative w-[650px] max-w-full">

          {/* Macbook Screen Frame */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/10/mack-screen-top.webp"
            alt="Macbook Frame"
            loading="lazy"
            className="w-full h-auto block"
          />

          {/* Video Inside Screen */}
          <div
            className="
              absolute 
              top-[8%] left-[11%]
              w-[78%] h-[72%]
              rounded-2xl overflow-hidden
              bg-black
            "
          >
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
            >
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          {/* Macbook Bottom */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/10/mack-book-bottom.webp"
            alt="Macbook Bottom"
            loading="lazy"
            className="w-full -mt-2"
          />

          {/* Platform */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/05/Group.svg"
            alt="Platform"
            loading="lazy"
            className="w-[80%] mx-auto -mt-10"
          />
        </div>
      </div>
    </section>
  );
}
