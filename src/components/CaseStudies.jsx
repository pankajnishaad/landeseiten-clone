import { useState } from "react";

export default function CaseStudies() {
  const studies = [
    {
      id: 1,
      name: "Patrick Häfner",
      quote:
        "My sales have increased fivefold in just 3 months thanks to the website.",
      company: "2besales",
      audience: "B2B",
      offer: "LinkedIn profile management",
      profile:
        "https://landeseiten.de/wp-content/uploads/2025/05/Group-1321314831-1024x769.webp",

      problemImg:
        "https://landeseiten.de/wp-content/uploads/2025/05/macbook-2-1024x608.webp",
      conceptImg:
        "https://landeseiten.de/wp-content/uploads/2025/05/macbook-1-1024x608.webp",

      problem:
        "Patrick's agency manages the LinkedIn accounts of CEOs. He advertised on Facebook and Instagram, reaching thousands. However, because he built the website himself, very few visitors submitted inquiries, as crucial sales psychology elements were missing.",

      concept:
        `Patrick's website needed to make his offer immediately clear. 
        We developed the headline: "We take over your LinkedIn profile – you gain more new customers."
        The design now reflects the quality of the service.`,

      result:
        "The agency's monthly revenue increased from €20,000 to a six-figure sum in a very short time, solely due to the website.",
    },

    {
      id: 2,
      name: "Karen Wittel",
      quote: "More than 20 highly qualified inquiries within the first few weeks.",
      company: "atambo GmbH",
      audience: "B2C",
      offer: "Travel agent",
      profile:
        "https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750580-1024x770.webp",

      problemImg:
        "https://landeseiten.de/wp-content/uploads/2025/06/macbook-2-1024x608.webp",
      conceptImg:
        "https://landeseiten.de/wp-content/uploads/2025/06/macbook-1-1-1024x608.webp",

      problem:
        "The travel agency presented all information, but the old website did not reflect the value of their exclusive trips.",

      concept:
        `We developed a bold marketing message:
        "atambo creates journeys that others envy." 
        The design and text now convert visitors into inquiries.`,

      result:
        "Since launching her website, she has been receiving several highly qualified inquiries every week.",
    },

    {
      id: 3,
      name: "Tom Zovko",
      quote: "We have generated six-figure sales multiple times through the website.",
      company: "Zovko Consulting GmbH",
      audience: "B2B",
      offer: "YouTube Marketing",
      profile:
        "https://landeseiten.de/wp-content/uploads/2025/05/Frame-2072750580-1-1024x768.webp",

      problemImg:
        "https://landeseiten.de/wp-content/uploads/2025/06/macbook-1024x608.webp",
      conceptImg:
        "https://landeseiten.de/wp-content/uploads/2025/06/macbook-1-1024x608.webp",

      problem:
        "Tom needed a completely new website for his new product structure that also generates inquiries.",

      concept:
        "Two websites were designed for different target groups, presenting the process and benefits clearly.",

      result:
        "Tom now receives daily inquiries and has generated six-figure revenues multiple times.",
    },
  ];

  const [active, setActive] = useState(1);

  return (
    <section className="relative bg-[#faf7ff] py-28 overflow-hidden">
      {/* Anchor */}
      <div id="casestudies"></div>

      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto px-6">
        <h2 className="text-5xl font-extrabold uppercase">
          The results from{" "}
          <span className="relative inline-block">
            landing page customers
            <span className="absolute left-0 bottom-[-10px] w-full h-[6px] bg-[#7c3aed]" />
          </span>
        </h2>
      </div>

      {/* Floating Circles */}
      <img
        src="https://landeseiten.de/wp-content/uploads/2025/05/Circles-3.svg"
        alt="circles"
        className="absolute right-10 top-20 w-[400px] opacity-40 animate-float"
      />

      {/* Accordion */}
      <div className="max-w-6xl mx-auto mt-20 space-y-6 px-6">
        {studies.map((s) => (
          <AccordionItem
            key={s.id}
            data={s}
            active={active}
            setActive={setActive}
          />
        ))}
      </div>

      {/* Divider Line Section */}
      <div className="hidden md:flex items-center justify-center gap-6 mt-28">
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Line-57.svg"
          alt="line"
        />
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Frame-1618875876.svg"
          alt="icon"
          className="w-10"
        />
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/05/Line-58.svg"
          alt="line"
        />
      </div>

      {/* Work With Us Section */}
      <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2 gap-12 items-center px-6">
        {/* Text */}
        <div className="bg-white rounded-3xl p-10 shadow-md">
          <h2 className="text-4xl font-extrabold uppercase mb-6">
            Here's how you can work with us
          </h2>

          <p className="text-gray-700 mb-4">
            Before we work together, we will analyze your current website in a
            free initial consultation.
          </p>

          <p className="text-gray-700">
            One of our marketing experts will then develop a concept for your
            website, outlining how it needs to be structured to regularly
            generate customer inquiries.
          </p>
        </div>

        {/* Image */}
        <img
          src="https://landeseiten.de/wp-content/uploads/2025/07/K1_07516_1_bearbeitet-1.webp"
          alt="consultation"
          className="rounded-3xl shadow-lg"
        />
      </div>
    </section>
  );
}

/* Accordion Item */
function AccordionItem({ data, active, setActive }) {
  const open = active === data.id;

  return (
    <div className="border rounded-3xl overflow-hidden bg-white shadow-sm">
      {/* Header */}
      <div
        className="flex items-center justify-between p-8 cursor-pointer"
        onClick={() => setActive(open ? null : data.id)}
      >
        <div className="flex gap-6 items-center">
          <img
            src={data.profile}
            alt="profile"
            className="w-[120px] rounded-xl"
          />

          <div>
            <p className="text-lg font-semibold italic">"{data.quote}"</p>
            <p className="text-purple-700 font-bold mt-2">
              — {data.name}
            </p>

            <div className="grid grid-cols-3 gap-6 mt-4 text-sm text-gray-600">
              <div>
                <p className="font-bold uppercase">Company:</p>
                <p>{data.company}</p>
              </div>
              <div>
                <p className="font-bold uppercase">Target audience:</p>
                <p>{data.audience}</p>
              </div>
              <div>
                <p className="font-bold uppercase">Offer:</p>
                <p>{data.offer}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full border text-xl font-bold">
          {open ? "−" : "+"}
        </div>
      </div>

      {/* Expanded Content */}
      {open && (
        <div className="border-t px-8 py-10 space-y-10">
          {/* Problem + Concept */}
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <img src={data.problemImg} alt="problem" />
              <h3 className="font-bold uppercase mt-4">Problem</h3>
              <p className="text-gray-700 mt-2">{data.problem}</p>
            </div>

            <div>
              <img src={data.conceptImg} alt="concept" />
              <h3 className="font-bold uppercase mt-4">Website concept</h3>
              <p className="text-gray-700 mt-2">{data.concept}</p>
            </div>
          </div>

          {/* Result */}
          <div>
            <h3 className="font-bold uppercase">Result</h3>
            <p className="text-gray-700 mt-2">{data.result}</p>
          </div>
        </div>
      )}
    </div>
  );
}
