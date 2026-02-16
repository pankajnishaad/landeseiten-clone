import { useEffect, useState } from "react";

export default function Navbar() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const scrollHandler = () => setSticky(window.scrollY > 170);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${sticky ? "bg-[#2b0249]/95 backdrop-blur-xl shadow-lg" : "bg-[#2b0249]"}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-6">
        
        {/* Logo */}
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/White-Vertical.svg"
          alt="logo"
          // className="w-[110px]"
          className="w-[110px] -ml-10"
          loading="lazy"
        />

        {/* Menu */}
        <nav className="hidden lg:flex">
          <ul className="flex gap-12 text-white text-[15px] font-medium">
            {[
              ["Why your website matters", "#warum-deine-website"],
              ["Case studies", "#casestudies"],
              ["How it is created", "#so-entsteht-deine-website"],
              ["FAQ", "#faq"],
              ["The team", "#das-team"],
              ["Portfolio", "#sc-portfolio"],
            ].map(([label, link]) => (
              <li key={label}>
                <a href={link} className="hover:text-[#2ec4b6] transition">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

