import PortfolioCollage5 from "./PortfolioCollage5";

export default function AboutLandeseiten() {
  return (
    <section className="relative w-full bg-[#3b015e] text-white py-24 overflow-hidden rounded-[40px]">

      {/* Floating Background Circles */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Ellipse-570-1.webp"
        alt="circle"
        className="absolute top-[-120px] left-[80px] w-[220px] opacity-30 animate-floatSlow"
      />

      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Ellipse-570-1.webp"
        alt="circle"
        className="absolute top-[40px] right-[140px] w-[180px] opacity-20 animate-floatFast"
      />

      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Circles-3.webp"
        alt="circles"
        className="absolute bottom-[200px] left-[50%] w-[250px] opacity-20 animate-floatSlow"
      />

      {/* Container */}
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-center text-4xl font-extrabold uppercase tracking-wide">
          ABOUT LANDESEITEN.DE
        </h2>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">

          {/* Left Text Box */}
          <div className="bg-white/10 border border-white/15 rounded-2xl p-8 leading-relaxed shadow-lg">
            <p>
              Many business owners underestimate how valuable their own website
              can be for acquiring new customers, especially today.
            </p>

            <p className="mt-5">
              Your own website plays a central role in what potential customers
              think about your offer and your company.
            </p>

            <p className="mt-5">
              That’s why at Landeseiten.de we’ve made it our mission to create
              websites that truly inspire and convince visitors to make an
              inquiry.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <img
              src="https://landeseiten.de/wp-content/uploads/2025/07/img-mobile.webp"
              alt="team"
              loading="lazy"
              className="w-full max-w-md rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        {/* Marketing Concept Heading */}
        <h2 className="text-center text-4xl font-extrabold uppercase mt-28">
          THEREFORE, ALL WEBSITES WE CREATE <br />
          FOLLOW A CLEAR MARKETING CONCEPT:
        </h2>

        {/* Concept Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {/* Card 1 */}
          <div className="conceptCard">
            <img
              src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-11.svg"
              alt="icon"
            />
            <p>
              Our professional copywriters write texts that resonate deeply with
              your target audience.
            </p>
          </div>

          {/* Card 2 */}
          <div className="conceptCard">
            <img
              src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-1-5.svg"
              alt="icon"
            />
            <p>
              Our graphic designers create a custom design that presents your
              company in the best possible light.
            </p>
          </div>

          {/* Card 3 */}
          <div className="conceptCard">
            <img
              src="https://landeseiten.de/wp-content/uploads/2025/05/image-7886-1.svg"
              alt="icon"
            />
            <p>
              And we handle the entire development of your new website right up
              to the launch.
            </p>
          </div>
        </div>

        {/* Goal Box */}
        <div className="mt-14 bg-white text-black rounded-xl px-8 py-5 flex gap-3 items-center max-w-3xl mx-auto shadow-xl">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-10.svg"
            alt="goal"
            className="w-10"
          />
          <p>
            <strong>Our goal:</strong> To help you get more customer inquiries
            with your new website.
          </p>
        </div>

        {/* Portfolio Collage */}
        <div className="relative mt-32 flex justify-center">
          <PortfolioCollage5 />

          {/* Button Overlay */}
          <button className="absolute bottom-10 bg-[#2bb673] hover:scale-105 transition px-8 py-3 rounded-xl font-semibold shadow-xl">
            Free initial consultation
          </button>
        </div>
      </div>
    </section>
  );
}
