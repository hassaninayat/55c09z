import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Sparkles, Palette, Camera } from "lucide-react";

const services = [
  {
    name: "Logo Design",
    description: "Crafting unique and memorable logos that represent your brand identity.",
    price: "$500",
    benefits: ["Custom Design", "Multiple Revisions", "High-Resolution Files"],
    icon: <Palette className="text-blue-500" />,
  },
  {
    name: "Brand Identity",
    description: "Comprehensive branding solutions to create a cohesive and professional image.",
    price: "$1200",
    benefits: ["Brand Guidelines", "Stationery Design", "Social Media Kit"],
    icon: <Sparkles className="text-blue-500" />,
  },
  {
    name: "Photography",
    description: "Professional photography services to capture stunning visuals for your brand.",
    price: "Starting at $300",
    benefits: ["High-Resolution Images", "Photo Editing", "On-Location Shoots"],
    icon: <Camera className="text-blue-500" />,
  },
];

function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="py-16 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="mt-4 text-lg text-gray-600">
            Transforming your vision into reality with professional design services.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.2 }}
            >
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex items-center justify-center p-6">
                  {service.icon}
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    {service.name}
                  </CardTitle>
                  <p className="mt-2 text-gray-600">{service.description}</p>
                  <div className="mt-4">
                    <Badge variant="outline">{service.price}</Badge>
                  </div>
                  <ul className="mt-4 list-disc list-inside text-gray-600">
                    {service.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                  <Button
                    variant="secondary"
                    className="mt-6 w-full bg-blue-500 text-white hover:bg-blue-600"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;