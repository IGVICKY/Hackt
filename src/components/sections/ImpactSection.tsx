import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Leaf, Droplets, TrendingDown } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 50000,
    suffix: "+",
    label: "Farmers Empowered",
    color: "primary",
  },
  {
    icon: Leaf,
    value: 25,
    suffix: "%",
    label: "Average Yield Increase",
    color: "success",
  },
  {
    icon: Droplets,
    value: 40,
    suffix: "%",
    label: "Water Conservation",
    color: "accent",
  },
  {
    icon: TrendingDown,
    value: 60,
    suffix: "%",
    label: "Reduced Crop Loss",
    color: "secondary",
  },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const colorClasses = {
  primary: "from-primary/20 to-primary/5 border-primary/30",
  success: "from-success/20 to-success/5 border-success/30",
  accent: "from-accent/20 to-accent/5 border-accent/30",
  secondary: "from-secondary/20 to-secondary/5 border-secondary/30",
};

const iconColors = {
  primary: "text-primary",
  success: "text-success",
  accent: "text-accent",
  secondary: "text-secondary",
};

export function ImpactSection() {
  return (
    <section id="impact" className="py-24 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium mb-4">
            Our Impact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Making a Difference
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Real results from farmers across the globe who transformed their agricultural practices with our AI platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl bg-gradient-to-br ${
                colorClasses[stat.color as keyof typeof colorClasses]
              } border backdrop-blur-sm`}
            >
              <stat.icon className={`w-10 h-10 ${iconColors[stat.color as keyof typeof iconColors]} mb-4`} />
              <p className="text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-primary-foreground/70 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
