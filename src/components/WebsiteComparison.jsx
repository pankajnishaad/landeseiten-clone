import { useEffect, useState } from "react";

export default function WebsiteComparison() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative bg-white py-32 overflow-hidden">
      {/* Background Big Text */}
      <h1 className="absolute top-[180px] left-1/2 -translate-x-1/2 text-[180px] font-extrabold text-gray-100 opacity-40 pointer-events-none">
        VERGLEICH
      </h1>

      {/* Heading */}
      <div className="text-center max-w-8xl mx-auto px-6 relative z-10 -mt-10">
  <h2 className="text-5xl font-extrabold uppercase leading-snug text-black">
          A regular website, a landing page, or <br />
          a website from{" "}
          <span className="relative inline-block">
            Landeseiten.de?
            <span className="absolute left-0 bottom-[-10px] w-full h-[6px] bg-purple-600 rounded-full"></span>
          </span>
        </h2>
      </div>

      {/* Comparison Table */}
      <div className="mt-20 max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-4 rounded-3xl overflow-hidden shadow-xl border">
          {/* Left Feature Column */}
          <div className="bg-gray-50 p-12 space-y-16">
            <Feature text="Present your company in a positive light" />
            <Feature text="Builds trust" />
            <Feature text="Brings you customer inquiries" />
          </div>

          {/* Normal Website */}
          <Column title="NORMAL WEBSITE" checks={["yes", "yes", "no"]} />

          {/* Landing Page */}
          <Column title="LANDING PAGE" checks={["no", "no", "yes"]} />

          {/* Landeseiten Column */}
          <div className="bg-purple-900 text-white p-12 space-y-16">
            <h3 className="text-xl font-bold uppercase text-center">
              WEBSITE OF <br /> LANDESEITEN.DE
            </h3>

            <Check type="yes" />
            <Check type="yes" />
            <Check type="yes" />
          </div>
        </div>
      </div>

      {/* Explanation Sticky Section */}
      <div className="mt-32 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start relative z-10">
        {/* LEFT Sticky Blocks */}
        <div className="space-y-14 sticky top-[280px]">
          <Block
            title="A run-of-the-mill website"
            desc="is often extensive, but not designed to generate inquiries."
          />

          <Block
            title="A landing page"
            desc="It's designed to generate inquiries, but often looks cheap and doesn't build trust in your company."
          />
        </div>

        {/* Laptop Image */}
        <div className="flex justify-center">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/05/macbook-1024x603.webp"
            alt="laptop"
            className="w-[560px] drop-shadow-xl"
          />
        </div>
      </div>

      {/* Final Highlight Sticky Green */}
      <div className="mt-40 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Card */}
        <div className="bg-green-50 rounded-3xl p-14 shadow-xl sticky top-[250px]">
          <h3 className="text-2xl font-extrabold uppercase">
            A website by{" "}
            <span className="text-green-600">Landeseiten.de</span>
          </h3>

          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            It combines the best of both worlds and is designed to encourage
            more visitors to contact you.
          </p>

          <button className="mt-10 bg-green-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition">
            Free initial consultation
          </button>
        </div>

        {/* Laptop + Icon */}
        <div className="relative flex justify-center">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/07/macbook-green-1024x603.webp"
            alt="good laptop"
            className="w-[560px] drop-shadow-xl"
          />

          {/* Floating Icon */}
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/07/Group.svg"
            alt="floating"
            className="absolute -top-6 right-10 w-20"
          />
        </div>
      </div>

      {/* Floating Parallax Images */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Ellipse-573-1024x1024.webp"
        alt="ellipse"
        className="absolute left-[-120px] bottom-[120px] w-[350px] opacity-40"
        style={{
          transform: `translateY(${scrollY * -0.15}px)`,
        }}
      />

      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750909-scaled.webp"
        alt="frame bg"
        className="absolute bottom-0 left-0 w-full opacity-20"
        style={{
          transform: `translateY(${scrollY * -0.05}px)`,
        }}
      />
    </section>
  );
}

/* Helpers */

function Feature({ text }) {
  return (
    <div className="flex items-center gap-4 text-lg font-medium text-gray-800">
      <span className="text-purple-600 text-3xl">✦</span>
      {text}
    </div>
  );
}

function Column({ title, checks }) {
  return (
    <div className="bg-gray-100 p-12 space-y-16 text-center">
      <h3 className="text-xl font-bold uppercase">{title}</h3>
      {checks.map((c, i) => (
        <Check key={i} type={c} />
      ))}
    </div>
  );
}

function Check({ type }) {
  return (
    <div
      className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center text-2xl font-bold ${
        type === "yes"
          ? "border-2 border-green-500 text-green-500"
          : "border-2 border-red-500 text-red-500"
      }`}
    >
      {type === "yes" ? "✓" : "✕"}
    </div>
  );
}

function Block({ title, desc }) {
  return (
    <div className="flex gap-6 bg-white rounded-2xl shadow-md p-8 animate-fadeInUp">
      {/* Icon */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Group-3.svg"
        alt="icon"
        className="w-8 h-8 mt-1"
      />

      <div>
        <h4 className="text-xl font-extrabold uppercase">{title}</h4>
        <p className="mt-2 text-lg text-gray-600 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
