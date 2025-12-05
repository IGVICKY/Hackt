import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Camera, X, AlertTriangle, CheckCircle, Loader2, Leaf, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DetectionResult {
  disease: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  treatment: string;
  prevention: string;
}

const mockResults: DetectionResult[] = [
  {
    disease: "Tomato Late Blight",
    confidence: 94.5,
    severity: "high",
    treatment: "Apply copper-based fungicide immediately. Remove affected leaves and destroy them.",
    prevention: "Ensure proper spacing, avoid overhead watering, and use resistant varieties.",
  },
  {
    disease: "Rice Leaf Blast",
    confidence: 89.2,
    severity: "medium",
    treatment: "Apply tricyclazole or isoprothiolane-based fungicides. Maintain field sanitation.",
    prevention: "Use resistant varieties, balanced fertilization, and proper water management.",
  },
  {
    disease: "Healthy Plant",
    confidence: 98.1,
    severity: "low",
    treatment: "No treatment needed. Your plant appears healthy!",
    prevention: "Continue good agricultural practices and regular monitoring.",
  },
];

export function DiseaseDetectionDemo() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setResult(mockResults[Math.floor(Math.random() * mockResults.length)]);
      setIsAnalyzing(false);
    }, 2500);
  };

  const clearImage = () => {
    setImage(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const severityColors = {
    low: "text-success bg-success/10",
    medium: "text-secondary bg-secondary/10",
    high: "text-destructive bg-destructive/10",
  };

  return (
    <section id="solutions" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Try It Now
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            AI Disease Detection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload a photo of your crop and get instant AI-powered diagnosis with treatment recommendations.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl border border-border shadow-lg overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              {/* Upload Area */}
              <div className="p-8 border-b lg:border-b-0 lg:border-r border-border">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" />
                  Upload Crop Image
                </h3>

                <AnimatePresence mode="wait">
                  {!image ? (
                    <motion.label
                      key="upload"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl cursor-pointer hover:border-primary hover:bg-primary/5 transition-all duration-300"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <Upload className="w-12 h-12 text-muted-foreground mb-4" />
                      <p className="text-foreground font-medium mb-1">Drop your image here</p>
                      <p className="text-sm text-muted-foreground">or click to browse</p>
                      <p className="text-xs text-muted-foreground mt-4">
                        Supports: JPG, PNG, WEBP (max 10MB)
                      </p>
                    </motion.label>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="relative"
                    >
                      <img
                        src={image}
                        alt="Uploaded crop"
                        className="w-full h-64 object-cover rounded-2xl"
                      />
                      <button
                        onClick={clearImage}
                        className="absolute top-3 right-3 p-2 rounded-full bg-foreground/80 text-background hover:bg-foreground transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {image && !result && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6"
                  >
                    <Button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      className="w-full"
                      size="lg"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Leaf className="w-5 h-5" />
                          Analyze Crop
                        </>
                      )}
                    </Button>
                  </motion.div>
                )}
              </div>

              {/* Results Area */}
              <div className="p-8">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Info className="w-5 h-5 text-accent" />
                  Analysis Results
                </h3>

                <AnimatePresence mode="wait">
                  {!result && !isAnalyzing && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-64 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Leaf className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">
                        Upload an image to see AI analysis results
                      </p>
                    </motion.div>
                  )}

                  {isAnalyzing && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-64"
                    >
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full border-4 border-muted" />
                        <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                      </div>
                      <p className="text-foreground font-medium mt-6">Analyzing your crop...</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        AI is examining the image
                      </p>
                    </motion.div>
                  )}

                  {result && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      {/* Detection Header */}
                      <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
                        <div className={`p-2 rounded-lg ${severityColors[result.severity]}`}>
                          {result.severity === "low" ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <AlertTriangle className="w-6 h-6" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{result.disease}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-sm text-muted-foreground">
                              Confidence: {result.confidence}%
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${severityColors[result.severity]}`}>
                              {result.severity} severity
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Treatment */}
                      <div className="p-4 rounded-xl border border-border">
                        <h5 className="text-sm font-semibold text-foreground mb-2">
                          Recommended Treatment
                        </h5>
                        <p className="text-sm text-muted-foreground">{result.treatment}</p>
                      </div>

                      {/* Prevention */}
                      <div className="p-4 rounded-xl border border-border">
                        <h5 className="text-sm font-semibold text-foreground mb-2">
                          Prevention Tips
                        </h5>
                        <p className="text-sm text-muted-foreground">{result.prevention}</p>
                      </div>

                      <Button variant="outline" onClick={clearImage} className="w-full">
                        Analyze Another Image
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
