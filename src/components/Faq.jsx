import { useState } from "react";

export default function Faq() {
  const faqs = [
    {
      q: "What distinguishes Landeseiten.de from other website agencies?",
      a: "Our goal at Landeseiten.de is to build a website that truly brings you more inquiries. Professional copywriters write convincing texts, designers create a custom design, and we support you until launch.",
    },
    {
      q: "How does a production process work?",
      a: "The first and most important step is the text. Then a designer creates the look. Only after your approval, the site is programmed and finally launched.",
    },
    {
      q: "Where is the site hosted?",
      a: "You decide where the site will be hosted. We can transfer it to your current provider or set up a new hosting solution for you.",
    },
    {
      q: "How long will it take for my website to go online?",
      a: "Normally your website will be online after 6–8 weeks, depending on how quickly you provide feedback.",
    },
    {
      q: "Why can't I just build my own website?",
      a: "If you want to appear professional, your website must reflect that. This works best with professional copywriters and designers.",
    },
    {
      q: "In which languages can I have my website created?",
      a: "We can create your website in any language – Arabic, Chinese, German, English, French, Greek, and more.",
    },
    {
      q: "Can my team develop the site?",
      a: "Yes! If you already have developers, we can deliver only text and design. But we can also manage the full project.",
    },
    {
      q: "Can I keep my domain?",
      a: "Of course! We can connect your existing domain or help you set up a new one.",
    },
    {
      q: "Can I make changes to my website afterwards?",
      a: "Yes. Either you maintain it yourself after delivery, or you can choose a maintenance contract with us for updates and security.",
    },
    {
      q: "Is my new website SEO optimized?",
      a: "Every website is built SEO optimized with meta tags, alt text, and loading speed improvements. For long-term SEO, we recommend an SEO agency partnership.",
    },
    {
      q: "Does Landeseiten.de have anything to do with Loft Film?",
      a: "Yes. Landeseiten.de belongs to a group with Loft Film and Rang1. Together we help customers build strong online visibility and gain more clients.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full bg-white py-20 relative">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-[#19002c] leading-snug">
          FREQUENTLY ASKED QUESTIONS <br />
          ABOUT CREATING A WEBSITE WITH <br />
          <span className="underline decoration-purple-600">
            LANDESEITEN.DE
          </span>
        </h2>

        {/* FAQ List */}
        <div className="mt-14 flex flex-col gap-5">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-[#f3f3f6] rounded-xl px-6 py-5 text-left shadow-sm"
            >
              {/* Question Row */}
              <button
                onClick={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
                className="w-full flex justify-between items-center"
              >
                <span className="text-lg font-medium text-[#19002c]">
                  {item.q}
                </span>

                {/* Plus Icon */}
                <span className="w-9 h-9 flex items-center justify-center rounded-full bg-purple-700 text-white text-xl font-bold">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>

              {/* Answer */}
              {openIndex === i && (
                <p className="mt-4 text-gray-600 text-base leading-relaxed">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
