import { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Calculator, Thermometer, Wind, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

const crops = [
  { name: "Rice", waterMultiplier: 1.2 },
  { name: "Wheat", waterMultiplier: 0.8 },
  { name: "Tomato", waterMultiplier: 1.0 },
  { name: "Cotton", waterMultiplier: 0.9 },
  { name: "Sugarcane", waterMultiplier: 1.5 },
  { name: "Maize", waterMultiplier: 0.85 },
];

const soilTypes = [
  { name: "Sandy", retention: 0.7 },
  { name: "Loamy", retention: 1.0 },
  { name: "Clay", retention: 1.3 },
  { name: "Silty", retention: 1.1 },
];

export function WaterCalculator() {
  const [crop, setCrop] = useState(crops[0]);
  const [soil, setSoil] = useState(soilTypes[1]);
  const [area, setArea] = useState(1);
  const [temperature, setTemperature] = useState(28);
  const [result, setResult] = useState<null | { daily: number; weekly: number; savings: number }>(null);

  const calculate = () => {
    const baseWater = 5; // Base liters per sq meter per day
    const tempFactor = temperature > 35 ? 1.3 : temperature > 30 ? 1.15 : 1;
    const daily = baseWater * crop.waterMultiplier * soil.retention * tempFactor * area;
    const weekly = daily * 7;
    const savings = Math.round((1 - 0.6) * 100); // 40% savings compared to traditional

    setResult({
      daily: Math.round(daily),
      weekly: Math.round(weekly),
      savings,
    });
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Smart Irrigation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Water Requirement Calculator
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Optimize your water usage with AI-powered calculations based on crop type, soil, and weather conditions.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl border border-border shadow-lg p-8"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="space-y-6">
                {/* Crop Selection */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Select Crop Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {crops.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setCrop(c)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          crop.name === c.name
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Soil Type */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Soil Type
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {soilTypes.map((s) => (
                      <button
                        key={s.name}
                        onClick={() => setSoil(s)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          soil.name === s.name
                            ? "bg-earth text-earth-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Area */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Farm Area (hectares): {area}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="10"
                    step="0.5"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>0.5 ha</span>
                    <span>10 ha</span>
                  </div>
                </div>

                {/* Temperature */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-destructive" />
                    Temperature: {temperature}°C
                  </label>
                  <input
                    type="range"
                    min="15"
                    max="45"
                    step="1"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-destructive"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>15°C</span>
                    <span>45°C</span>
                  </div>
                </div>

                <Button onClick={calculate} className="w-full" size="lg">
                  <Calculator className="w-5 h-5" />
                  Calculate Water Needs
                </Button>
              </div>

              {/* Results Section */}
              <div className="flex flex-col justify-center">
                {!result ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-8 rounded-2xl bg-muted/30">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <Droplets className="w-8 h-8 text-accent" />
                    </div>
                    <p className="text-muted-foreground">
                      Configure your parameters and click calculate to see water requirements
                    </p>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    {/* Daily */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Droplets className="w-5 h-5 text-accent" />
                        <span className="text-sm font-medium text-muted-foreground">Daily Requirement</span>
                      </div>
                      <p className="text-3xl font-display font-bold text-foreground">
                        {result.daily.toLocaleString()} <span className="text-lg text-muted-foreground">liters</span>
                      </p>
                    </div>

                    {/* Weekly */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Cloud className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-muted-foreground">Weekly Requirement</span>
                      </div>
                      <p className="text-3xl font-display font-bold text-foreground">
                        {result.weekly.toLocaleString()} <span className="text-lg text-muted-foreground">liters</span>
                      </p>
                    </div>

                    {/* Savings */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-success/10 to-success/5 border border-success/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Wind className="w-5 h-5 text-success" />
                        <span className="text-sm font-medium text-muted-foreground">Potential Water Savings</span>
                      </div>
                      <p className="text-3xl font-display font-bold text-success">
                        {result.savings}% <span className="text-lg text-muted-foreground">vs traditional</span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
