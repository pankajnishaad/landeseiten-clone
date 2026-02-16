import { motion, useScroll, useTransform } from "framer-motion";

export default function WarumWebsite() {
  // Scroll Parallax Effect (Background Circle)
  const { scrollYProgress } = useScroll();
  const yCircle = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="warum-deine-website"
      className="relative w-full bg-[#faf9fc] text-black py-28 overflow-hidden"
    >
      {/* ================= Decorative Background Circle ================= */}
      <motion.img
        style={{ y: yCircle }}
        src="https://landeseiten.de/wp-content/uploads/2025/05/Circles-4.svg"
        alt="circle-bg"
        className="absolute right-[-120px] top-[120px] w-[520px] opacity-90 pointer-events-none"
      />

      {/* ================== TOP HEADING ================== */}
      <div className="text-center max-w-6xl mx-auto px-6 relative z-10">
        <p className="text-lg font-medium text-purple-700">Your website</p>

        <h2 className="mt-6 text-6xl font-extrabold uppercase leading-tight">
          The linchpin of your <br /> marketing
        </h2>
      </div>

      {/* ================== MAIN CONTENT ================== */}
      <div className="mt-24 max-w-7xl mx-auto px-10 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* LEFT TEXT SIDE */}
        <div className="relative">
          {/* Floating Icon */}
          <motion.img
            src="https://landeseiten.de/wp-content/uploads/2025/05/552.svg"
            alt="float-icon"
            className="absolute right-10 top-10 w-[180px]"
            animate={{
              x: [0, 20, 0],
              y: [0, 15, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Small Icon */}
          <motion.img
            src="https://landeseiten.de/wp-content/uploads/2025/05/1.svg"
            alt="small-icon"
            className="absolute right-40 top-32 w-[70px] hidden md:block"
            animate={{
              x: [0, 10, 0],
              y: [0, 8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Text Block */}
          <p className="text-2xl font-medium leading-relaxed max-w-lg">
            No matter where a customer first discovers you, it is on your
            website that they decide whether or not to submit an inquiry.
          </p>

          <p className="mt-16 text-xl leading-relaxed text-gray-800 max-w-lg">
            Many entrepreneurs believe that optimizing their website is a
            nice-to-have and that their online presence is a kind of digital
            business card.
          </p>

          <p className="mt-20 font-extrabold uppercase text-xl tracking-wide">
            Today, a website is more important than ever before.
          </p>
        </div>

        {/* ================= RIGHT IMAGE SIDE (Updated Laptop Mockup) ================= */}
        <div className="flex justify-center relative">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/07/Image100.webp"
            alt="Laptop Comparison Mockup"
            loading="lazy"
            className="w-full max-w-[700px] relative z-10"
          />
        </div>
      </div>

      {/* ================== ICON CARDS SECTION ================== */}
      <div className="mt-28 text-center max-w-6xl mx-auto px-6 relative z-10">
        <p className="text-2xl font-medium leading-snug">
          Because it doesn't matter where potential new customers first hear
          about you.
        </p>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-4 gap-10">
          {iconCards.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06 }}
              className="bg-gradient-to-b from-[#f6f1fb] to-[#ece3f8]
              rounded-3xl py-14 px-6 flex flex-col items-center justify-center shadow-md"
            >
              <img
                src={item.icon}
                alt="icon"
                loading="lazy"
                className="w-14 mb-8"
              />

              <p className="text-xl font-bold text-gray-900 text-center">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================== BOTTOM HIGHLIGHT BOX ================== */}
      <motion.div
        className="mt-20 max-w-5xl mx-auto px-6 relative z-10"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="bg-[#f3eef9] rounded-2xl py-8 px-10 flex items-center gap-6 shadow-sm">
          <div className="w-[6px] h-14 bg-purple-700 rounded-full"></div>

          <p className="text-xl font-medium">
            Before making a purchase decision, they always visit your website
            first.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* ================= ICON DATA ================= */
const iconCards = [
  {
    icon: "https://landeseiten.de/wp-content/uploads/2025/06/Group-1321314798.svg",
    text: "Whether at a trade fair",
  },
  {
    icon: "https://landeseiten.de/wp-content/uploads/2025/06/Group-1321314793.svg",
    text: "via Google",
  },
  {
    icon: "https://landeseiten.de/wp-content/uploads/2025/06/Group-1321314790.svg",
    text: "Through recommendations",
  },
  {
    icon: "https://landeseiten.de/wp-content/uploads/2025/06/Group-1321314793-1.svg",
    text: "Via social media",
  },
];
