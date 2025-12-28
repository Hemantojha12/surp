import { Layout } from "@/components/Layout";
import { Button } from "@/components/Button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Services() {
  const packages = [
    {
      name: "Essential",
      price: "$499",
      desc: "Perfect for quick sessions and portraits.",
      features: ["1 Hour Session", "15 High-End Retouched Photos", "Online Gallery", "1 Location", "Digital Download"]
    },
    {
      name: "Premium",
      price: "$1,299",
      desc: "Comprehensive coverage for events.",
      features: ["4 Hour Coverage", "50+ High-End Retouched Photos", "Online Gallery", "2 Locations", "Print Release", "Short Highlight Reel"]
    },
    {
      name: "Ultimate",
      price: "$3,499",
      desc: "Full day wedding or cinematic production.",
      features: ["Full Day Coverage (8-10 Hours)", "Second Shooter Included", "Drone Videography", "All Raw Files", "Premium Photo Album", "Full Cinematic Film"]
    }
  ];

  return (
    <Layout>
      <div className="bg-black text-white min-h-screen py-24">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Investment & Packages</h1>
            <p className="text-gray-400 text-lg">
              Transparent pricing for professional quality. Choose the package that best fits your needs, or contact us for a custom quote.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`
                  relative p-8 md:p-12 border transition-colors duration-500 flex flex-col
                  ${idx === 1 
                    ? "bg-zinc-900 border-white/20" 
                    : "bg-black border-white/10 hover:border-white/30"
                  }
                `}
              >
                {idx === 1 && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-1 text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                
                <h3 className="font-display text-3xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-gray-400 mb-6 text-sm">{pkg.desc}</div>
                <div className="text-5xl font-light mb-8">{pkg.price}</div>
                
                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start text-gray-300 text-sm">
                      <Check className="w-4 h-4 mr-3 text-white mt-1 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link href="/booking" className="w-full">
                  <Button 
                    variant={idx === 1 ? "primary" : "outline"} 
                    className="w-full"
                  >
                    Select Package
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-24 text-center border-t border-white/10 pt-16">
            <h3 className="font-display text-2xl font-bold mb-4">Need something custom?</h3>
            <p className="text-gray-400 mb-8">We offer bespoke packages for unique requirements.</p>
            <Link href="/contact">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Contact Us for a Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
