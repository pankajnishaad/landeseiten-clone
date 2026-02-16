export default function BuildNewWebsite() {
  return (
    <section className="relative bg-[#3a005c] py-28 overflow-hidden">
      {/* Background Ellipse Motion */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Ellipse-570-1-1-scaled.webp"
        alt=""
        className="absolute right-[-300px] top-[200px] w-[700px] opacity-30 animate-floatSlow"
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6">
        {/* Left Image */}
        <div className="relative">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/05/image.webp"
            alt="Laptop"
            className="w-full max-w-[520px] mx-auto"
            loading="lazy"
          />
        </div>

        {/* Right Content */}
        <div className="text-white">
          <h2 className="text-4xl font-extrabold leading-snug">
            WE WILL ALSO BUILD <br /> YOUR NEW WEBSITE
          </h2>

          <p className="mt-5 text-white/80 text-lg">
            A website from Landeseiten.de not only looks good, but is also
            psychologically designed to bring you more inquiries.
          </p>

          {/* Points */}
          <div className="mt-10 space-y-8">
            {/* Point 1 */}
            <div className="flex gap-5 items-start animate-fadeUp">
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-7.svg"
                className="w-12"
                alt=""
              />
              <div>
                <p className="text-purple-300 font-bold">/ 01 /</p>
                <p className="text-white/90">
                  Our marketing experts write texts that convince your target
                  audience.
                </p>
              </div>
            </div>

            {/* Point 2 */}
            <div className="flex gap-5 items-start animate-fadeUp delay-200">
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-1-3.svg"
                className="w-12"
                alt=""
              />
              <div>
                <p className="text-purple-300 font-bold">/ 02 /</p>
                <p className="text-white/90">
                  Our designers create a custom design that presents your
                  company professionally.
                </p>
              </div>
            </div>

            {/* Point 3 */}
            <div className="flex gap-5 items-start animate-fadeUp delay-500">
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-2-3.svg"
                className="w-12"
                alt=""
              />
              <div>
                <p className="text-purple-300 font-bold">/ 03 /</p>
                <p className="text-white/90">
                  All sections are designed to build trust and generate more
                  inquiries.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="mt-12 bg-green-500 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">
            Free initial consultation
          </button>
        </div>
      </div>
    </section>
  );
}
