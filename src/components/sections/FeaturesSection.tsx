import { motion } from "framer-motion";
import { 
  ScanSearch, 
  Droplets, 
  Sun, 
  BarChart3, 
  Leaf, 
  CloudRain,
  Bug,
  Wheat
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "Disease Detection",
    description: "AI-powered image analysis identifies 26+ crop diseases with 92%+ accuracy in seconds.",
    color: "primary",
  },
  {
    icon: Bug,
    title: "Pest Identification",
    description: "Detect and identify harmful pests early to prevent crop damage and reduce losses.",
    color: "destructive",
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    description: "Optimize water usage with predictive models that save up to 40% water consumption.",
    color: "accent",
  },
  {
    icon: Sun,
    title: "Weather Integration",
    description: "Real-time weather data and forecasts to plan farming activities effectively.",
    color: "secondary",
  },
  {
    icon: Leaf,
    title: "Nutrient Analysis",
    description: "Detect deficiencies early and get precise fertilizer recommendations.",
    color: "success",
  },
  {
    icon: Wheat,
    title: "Yield Prediction",
    description: "ML models forecast harvest yields to optimize planning and market timing.",
    color: "earth",
  },
  {
    icon: BarChart3,
    title: "Market Insights",
    description: "Price forecasting and market trends to maximize your farming profits.",
    color: "primary",
  },
  {
    icon: CloudRain,
    title: "Climate Adaptation",
    description: "Recommendations for sustainable practices adapted to changing climate conditions.",
    color: "accent",
  },
];

const colorClasses = {
  primary: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  secondary: "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground",
  accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground",
  success: "bg-success/10 text-success group-hover:bg-success group-hover:text-success-foreground",
  destructive: "bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground",
  earth: "bg-earth/10 text-earth group-hover:bg-earth group-hover:text-earth-foreground",
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Comprehensive Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything Your Farm Needs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From disease detection to yield prediction, our AI-powered platform covers 
            every aspect of modern sustainable agriculture.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                    colorClasses[feature.color as keyof typeof colorClasses]
                  }`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
