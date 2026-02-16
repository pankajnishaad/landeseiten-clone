import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section className="mt-28 flex justify-center px-12">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-[750px] rounded-3xl overflow-hidden shadow-2xl border border-purple-400/30"
      >
        <img
          src="https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc"
          alt="Laptop"
          className="w-full object-cover"
        />

        {/* Play Button */}
        <div className="absolute inset-0 flex justify-center items-center">
          <button className="bg-[#2ec4b6] w-20 h-20 rounded-full flex items-center justify-center text-3xl hover:scale-110 transition">
            ▶
          </button>
        </div>
      </motion.div>
    </section>
  );
}
