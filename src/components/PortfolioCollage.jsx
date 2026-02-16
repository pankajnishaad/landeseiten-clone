export default function PortfolioCollage() {
  const columns = [
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-2-1.webp",
    "https://landeseiten.de/wp-content/uploads/2025/10/Column-1-3.webp",
  ];

  return (
    <div className="absolute right-[-100px] top-[80px] w-[650px] h-[520px] rotate-[15deg] flex gap-6 overflow-hidden">
      {columns.map((src, i) => (
        <div key={i} className="w-1/3 overflow-hidden">
          <img
            src={src}
            alt="portfolio"
            loading="lazy"
            className={i === 1 ? "animate-scrollDown" : "animate-scrollUp"}
          />
        </div>
      ))}

      {/* Fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2b0249] via-transparent to-[#2b0249]" />
    </div>
  );
}
