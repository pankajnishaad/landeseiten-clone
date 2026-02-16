import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#3b005c] text-white overflow-hidden">
      {/* Decorative Circles */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/06/Circles-4-1.svg"
        alt="circles"
        className="absolute top-20 left-10 w-[220px] opacity-40 animate-floatSlow"
      />

      {/* Location Section */}
      <div className="max-w-7xl mx-auto px-10 py-24 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 shadow-xl">
          <h2 className="text-4xl font-extrabold uppercase mb-6">
            Our Location
          </h2>

          <p className="text-white/80 leading-relaxed mb-6">
            Where is the Landeseiten.de team located? Our headquarters are in
            Munich. We have digitized our processes to such an extent that we
            can handle complete website productions via telephone and video
            conference.
          </p>

          <p className="text-white/80 leading-relaxed">
            A personal meeting on-site is possible, but not necessary. This
            allows us to create websites for companies throughout Germany,
            Austria, and Switzerland.
          </p>
        </div>

        {/* Right Map Image */}
        <div className="relative flex justify-center">
          <img
            src="https://landeseiten.de/wp-content/uploads/2025/05/Vector-321.svg"
            alt="map"
            className="w-full max-w-[520px] opacity-90"
          />

          {/* Pin + Logo */}
          <div className="absolute top-[90px] right-[140px] flex flex-col items-center">
            <div className="bg-white/20 p-4 rounded-2xl shadow-lg">
              <img
                src="https://landeseiten.de/wp-content/uploads/2025/05/Column.svg"
                alt="logo"
                className="w-20"
              />
            </div>
            <span className="w-4 h-4 bg-green-400 rounded-full mt-3"></span>
          </div>

          {/* Munich Label */}
          <p className="absolute bottom-[130px] text-3xl font-bold opacity-70">
            München
          </p>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-10 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="https://landeseiten.de/wp-content/uploads/2025/05/Column.svg"
              alt="logo"
              className="w-32"
            />
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap gap-6 text-sm font-medium text-white/80">
            <li>
              <a href="#warum-deine-website" className="hover:text-white">
                Why your website matters
              </a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-white">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#casestudies" className="hover:text-white">
                Case studies
              </a>
            </li>
            <li>
              <a href="#so-entsteht-deine-website" className="hover:text-white">
                Website creation
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </li>
            <li>
              <a href="#das-team" className="hover:text-white">
                The team
              </a>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/landeseiten"
              target="_blank"
              className="hover:scale-110 transition"
            >
              <Facebook />
            </a>
            <a
              href="https://www.instagram.com/landeseiten_de/"
              target="_blank"
              className="hover:scale-110 transition"
            >
              <Instagram />
            </a>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="max-w-7xl mx-auto px-10 pb-10 flex flex-col md:flex-row justify-between items-center text-sm text-white/60 gap-4">
          <p>2026 landing pages | All rights reserved</p>

          <div className="flex gap-6">
            <a
              href="https://landeseiten.de/datenschutz/"
              className="hover:text-white"
            >
              Data protection
            </a>
            <a
              href="https://landeseiten.de/impressum/"
              className="hover:text-white"
            >
              Imprint
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
