export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-24 px-16">
      <h2 className="text-5xl font-extrabold text-center uppercase">
        Experiences with <span className="text-primary">Landseiten.de</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10 mt-16">
        {["Patrick", "Karen", "Jochen"].map((name, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl shadow-lg overflow-hidden"
          >
            <div className="h-48 bg-primary flex items-center justify-center text-white text-xl">
              ▶ Video
            </div>

            <div className="p-8">
              <p className="text-gray-700">
                "My sales have increased significantly thanks to the new
                website."
              </p>
              <p className="mt-6 font-semibold text-primary">— {name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
