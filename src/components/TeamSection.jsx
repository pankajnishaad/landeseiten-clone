export default function TeamSection() {
  const team = [
    {
      name: "Felix Werner",
      role: "Managing Director",
      desc: `Only those with a website built on the right marketing strategy will receive inquiries. 
      Felix and his team have supported more than 1,000 companies with their online presence.`,
      image:
        "https://landeseiten.de/wp-content/uploads/2025/05/Frame-1618874987-2.webp",
    },
    {
      name: "Kevin Bussewitz",
      role: "Team Lead Strategy",
      desc: `A website needs to look good, of course! But above all, it should deliver results. 
      Kevin and his team advise you on your online presence and ensure prospects become customers.`,
      image:
        "https://landeseiten.de/wp-content/uploads/2025/05/Frame-1618874987-1-2.webp",
    },
    {
      name: "Vincent Gaschler",
      role: "Head of Project Team",
      desc: `Vincent leads our team of professional copywriters, designers, developers, and managers. 
      He ensures every website is visually stunning and generates more inquiries.`,
      image:
        "https://landeseiten.de/wp-content/uploads/2025/05/image-8-3.webp",
    },
  ];

  return (
    <section className="relative bg-white py-28 overflow-hidden">
      {/* Floating Decorative Circle */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Circles-5-1.svg"
        alt="circle"
        className="absolute bottom-10 left-10 w-40 opacity-40 animate-floatSlow"
      />

      {/* Heading */}
      <div className="text-center max-w-5xl mx-auto px-6">
        <h2 className="text-5xl font-extrabold uppercase">
          THE MINDS BEHIND{" "}
          <span className="relative inline-block text-purple-700">
            LANDESEITEN.DE
            <span className="absolute left-0 bottom-[-8px] w-full h-[5px] bg-purple-600 rounded-full"></span>
          </span>
        </h2>
      </div>

      {/* Team Grid */}
      <div className="mt-20 max-w-6xl mx-auto flex flex-col gap-14 px-8">
        {team.map((member, i) => (
          <div
            key={i}
            className={`grid md:grid-cols-2 gap-10 items-center ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Image Card */}
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-[320px] object-cover"
              />
            </div>

            {/* Text Card */}
            <div className="bg-[#f8f5ff] rounded-3xl p-10 shadow-md">
              <h3 className="text-xl font-bold uppercase">
                {member.name}
              </h3>
              <p className="text-purple-600 font-semibold mt-2">
                {member.role}
              </p>

              <p className="mt-6 text-gray-700 leading-relaxed">
                {member.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-16 flex justify-center">
        <a
          href="https://landeseiten.de/team/"
          className="bg-purple-700 text-white px-10 py-4 rounded-xl font-semibold shadow-lg transition hover:scale-105"
        >
          Get to know the team
        </a>
      </div>
    </section>
  );
}
