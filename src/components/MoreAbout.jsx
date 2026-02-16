export default function MoreAbout() {
  const videos = [
    {
      title: "Felix Werner at the Munich Marketing Congress 2023",
      thumb: "https://landeseiten.de/wp-content/uploads/2025/05/image-8-2.webp",
      link: "https://www.youtube.com/embed/TJw90r4K2BY",
    },
    {
      title: "Felix Werner in an interview with Loft Film founder Jonas Eisert",
      thumb:
        "https://landeseiten.de/wp-content/uploads/2025/05/Thumbnail_LS-Podcast_Felix.webp",
      link: "https://www.youtube.com/embed/qFlwO-5raew",
    },
    {
      title: "Felix Werner at the Entrepreneur Journal",
      thumb: "https://landeseiten.de/wp-content/uploads/2025/05/image-9.webp",
      link: "https://www.youtube.com/embed/PvbWhTqdZ5E",
    },
  ];

  return (
    <section className="relative w-full bg-white py-24 overflow-hidden">
      {/* Heading */}
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-[#14001f]">
          MORE ABOUT LANDESEITEN.DE
        </h2>
      </div>

      {/* Top Articles */}
      <div className="max-w-6xl mx-auto px-6 mt-20 grid md:grid-cols-2 gap-14 items-center relative">
        {/* Left iPad */}
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Free_iPad_Mockup_2-1-scaled.webp"
          alt="Magazine Mockup"
          loading="lazy"
          className="w-[420px] rotate-[-12deg] mx-auto drop-shadow-xl"
        />

        {/* Right Text */}
        <div className="space-y-14">
          {/* Entrepreneur Journal */}
          <div>
            <h3 className="font-bold text-lg text-[#14001f] uppercase">
              Entrepreneur Journal
            </h3>
            <p className="text-gray-600 mt-3 max-w-sm">
              Felix Werner reveals how clear website design and targeted content
              can effectively convince customers.
            </p>

            <a
              href="https://www.unternehmerjournal.de/felix-werner-von-landeseiten-interview/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 px-8 py-3 bg-[#5b21b6] text-white font-semibold rounded-lg hover:scale-105 transition"
            >
              Continue to the article
            </a>
          </div>

          {/* Winner Magazine */}
          <div>
            <h3 className="font-bold text-lg text-[#14001f] uppercase">
              Winner Magazine
            </h3>
            <p className="text-gray-600 mt-3 max-w-sm">
              Felix Werner explains how companies can receive more qualified
              inquiries with psychologically optimized websites.
            </p>

            <a
              href="https://gewinnermagazin.de/webseiten-experte-felix-werner-von-landeseiten-de-verraet-so-bekommen-unternehmen-mehr-anfragen/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 px-8 py-3 bg-[#5b21b6] text-white font-semibold rounded-lg hover:scale-105 transition"
            >
              Continue to the article
            </a>
          </div>
        </div>

        {/* Right iPad Floating */}
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Free_iPad_Mockup_4-1-scaled.webp"
          alt="Entrepreneur Mockup"
          loading="lazy"
          className="hidden md:block absolute right-[-80px] top-[-40px] w-[420px] rotate-[12deg] drop-shadow-2xl"
        />
      </div>

      {/* Divider Icon */}
      <div className="flex justify-center mt-20">
        <div className="w-10 h-10 rounded-full bg-[#5b21b6] flex items-center justify-center text-white font-bold">
          ⬣
        </div>
      </div>

      {/* Video Slider Section */}
      <div className="max-w-6xl mx-auto px-6 mt-16">
        <div className="bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] p-3 rounded-3xl">
          <div className="bg-white rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {videos.map((video, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden shadow-md bg-gray-50"
                >
                  {/* Thumbnail */}
                  <div className="relative group">
                    <img
                      src={video.thumb}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-[170px] object-cover"
                    />

                    {/* Play Button */}
                    <a
                      href={video.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-14 h-14 rounded-full bg-white/80 flex items-center justify-center text-xl font-bold group-hover:scale-110 transition">
                        ▶
                      </div>
                    </a>
                  </div>

                  {/* Caption */}
                  <p className="p-5 text-sm font-medium text-gray-700">
                    {video.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Scroll Bar */}
            <div className="mt-10 flex justify-center">
              <div className="w-[60%] h-2 bg-[#7c3aed] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
