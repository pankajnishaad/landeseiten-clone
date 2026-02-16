export default function PortfolioCollage5() {
  const columns = [
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-5-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-5-2.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-5-3.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-5-4-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-5-5.webp",
  ];

  return (
    <div className="w-full max-w-6xl h-[520px] overflow-hidden rounded-[30px] relative rotate-[-8deg] flex gap-5">

      {columns.map((src, i) => (
        <div key={i} className="w-1/5 overflow-hidden">
          <img
            src={src}
            alt="portfolio"
            loading="lazy"
            className={`w-full ${
              i % 2 === 0 ? "animate-scrollUp" : "animate-scrollDown"
            }`}
          />
        </div>
      ))}

      {/* Dark Fade Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3b015e] via-transparent to-[#3b015e]" />
    </div>
  );
}
