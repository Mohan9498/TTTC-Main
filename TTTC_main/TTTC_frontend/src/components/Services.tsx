import { motion } from "framer-motion";
import { 
  Eye, 
  Target, 
  HandHeart, 
  Brain, 
  Puzzle, 
  Lightbulb,
  Ear,
  Activity,
  Sparkles,
  LucideIcon
} from "lucide-react";
import { getservices, type Services } from "@/services/modules/services.api";
import { useEffect, useMemo, useState } from "react";
import Index from "@/pages/Index";

const ICONS:Record<string, LucideIcon>={
  Eye,
  Target,
  HandHeart,
  Brain,
  Puzzle,
  Ear,
  Activity,
  Sparkles,
  Lightbulb,
}
const STYLE_PRESETS = [
  { color: "bg-primary/20", iconColor: "text-secondary-foreground" },
  { color: "bg-lavender", iconColor: "text-lavender-foreground" },
  { color: "bg-peach", iconColor: "text-peach-foreground" },
  { color: "bg-accent", iconColor: "text-accent-foreground" },
  { color: "bg-sky", iconColor: "text-sky-foreground" },
  { color: "bg-success", iconColor: "text-success-foreground" },
  { color: "bg-primary/20", iconColor: "text-primary" },
  { color: "bg-accent/90", iconColor: "text-accent-foreground" },
];



const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  },
};

const Services = () => {

  const[services, setServices] = useState<Services[]>([]);
  const[loading, setloading] = useState(true);

  useEffect(()=>{
    (async () =>{
      try {
        const response = await getservices();
        setServices(response)
      } catch (e) {
        console.error("Services APT error", e)
      }finally {
        setloading(false)
      }
    })();
  }, []);

  const renderedServices = useMemo(()=>{
      return services.map((s, index) => {
        const Icon = ICONS[s.icon] ?? Sparkles;
        const style = STYLE_PRESETS[index % STYLE_PRESETS.length];

        return {
          ...s,
          Icon,
          ...style,
        };
      });
  }, [services]);

  return (
    <section id="services" className="py-20 bg-card relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-lavender/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            <Lightbulb className="w-4 h-4" />
            Services We Provide
          </motion.span>
          
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Providing Good Qualities
            <br />
            <span className="text-gradient">For Your Loving Kids</span>
          </h2>
          
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive therapy services designed to support your child's unique developmental journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {renderedServices.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div className="bg-background rounded-2xl p-6 h-full shadow-soft hover:shadow-float transition-all duration-300 border border-border/50">
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-5`}
                >
                  <service.Icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
