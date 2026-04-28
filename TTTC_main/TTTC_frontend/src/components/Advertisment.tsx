import { motion, cubicBezier } from "framer-motion";
import { Sparkles, Globe, Code2, Smartphone, Rocket, HelpCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CATALOG = [
  {
    title: "Website Design",
    desc: "Modern websites that build trust and drive enquiries",
    Icon: Globe,
    image: "/images/website-design.PNG",
  },
  {
    title: "Web Applications",
    desc: "Admin panels & portals to run your business smarter",
    Icon: Code2,
    image: "/images/web-applications.jpg",
  },
  {
    title: "Website Design",
    desc: "Modern websites that build trust and drive enquiries",
    Icon: Globe,
    image: "/images/website-design.PNG",
  },
  {
    title: "Mobile Apps",
    desc: "Android / iOS apps to reach more customers",
    Icon: Smartphone,
    image: "/images/social.jpg",
  },
  {
    title: "Sales Growth",
    desc: "SEO + performance to grow traffic and increase sales",
    Icon: Rocket,
    image: "/images/sales-and-growth.jpg",
  },
];

const Advertisement = () => {
  const [index, setIndex] = useState(0);
  const intervalMs = 4000;

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % CATALOG.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, []);

  const item = useMemo(() => CATALOG[index], [index]);

  return (
    <section className="relative z-2" onClick={() => window.open("https://ttss-frontend.vercel.app/", "_blank")}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{
          opacity: 1,
          y: [0, -8, 0],
          scale: [1, 1.01, 1],
        }}
        transition={{
          opacity: { delay: 0.2, duration: 0.6 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative rounded-3xl p-5 sm:p-6 md:p-8 text-white overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/images/5076404.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl animate-pulse bg-white/10" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left lg:max-w-xl cursor-pointer">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wide">
                Grow your business with us
              </span>
            </div>
            <h2 className="text-lg sm:text-xl md:text-1xl font-bold leading-tight mb-3">
              We Build Powerful,{" "}
              <span className="text-yellow-300">Scalable Software</span> Solutions <br />
              That Transform Your Ideas Into <span className="text-yellow-300">Digital Success</span><br />
              And Drive Measurable <span className="text-yellow-300">Business Growth</span>.
            </h2>
          </div>

          {/* RIGHT STACKED CARD SLIDER */}
          <div className="w-full lg:w-[580px] mr-[100px] cursor-pointer">
            <div className="relative h-[260px] sm:h-[220px] flex items-center justify-center">
              {CATALOG.map((card, i) => {
                const total = CATALOG.length;
                let relativePos = i - index;
                if (relativePos < -Math.floor(total / 2)) relativePos += total;
                if (relativePos > Math.floor(total / 2)) relativePos -= total;

                // Determine visual positions
                let scale = 0.8, x = 0, opacity = 0, zIndex = 0, rotateY = 0;
                if (relativePos === 0) { // center card
                  scale = 1;
                  x = 0;
                  opacity = 1;
                  zIndex = 10;
                  rotateY = 0;
                } else if (relativePos === 1) { // right
                  scale = 0.92;
                  x = 80;
                  opacity = 0.7;
                  zIndex = 9;
                  rotateY = -10;
                } else if (relativePos === -1) { // left
                  scale = 0.92;
                  x = -80;
                  opacity = 0.7;
                  zIndex = 9;
                  rotateY = 10;
                } else if (relativePos === 2) { // far right
                  scale = 0.85;
                  x = 160;
                  opacity = 0.4;
                  zIndex = 8;
                  rotateY = -15;
                } else if (relativePos === -2) { // far left
                  scale = 0.85;
                  x = -160;
                  opacity = 0.4;
                  zIndex = 8;
                  rotateY = 15;
                }

                return (
                  <motion.div
                    key={card.title}
                    animate={{ scale, x, opacity, zIndex, rotateY }}
                    transition={{ duration: 0.8, ease: cubicBezier(0.16, 1, 0.3, 1) }}
                    className="absolute w-full h-[200px] sm:h-[220px] rounded-2xl overflow-hidden border border-white/55 shadow-xl"
                    style={{
                      backgroundImage: `url(${card.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-white bg-gradient-to-t from-black/100 via-black/50 to-transparent">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm p-2.5 border border-white/10">
                          <card.Icon className="w-5 h-5 text-yellow-300" />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-sm sm:text-base">{card.title}</div>
                          <div className="text-xs sm:text-sm text-white/85 mt-0.5">{card.desc}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        <span className="ml-3 text-[10px] sm:text-[11px] font-semibold tracking-wide text-white/80 uppercase">
                          Tiny Todds
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Advertisement;