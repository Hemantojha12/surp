import { Layout } from "@/components/Layout";
import { Button } from "@/components/Button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Video, Star } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10" />
          {/* Unsplash: Moody black and white landscape or architecture */}
          <img 
            src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover grayscale opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="container relative z-20 px-6 text-center"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-9xl font-bold mb-6 tracking-tight leading-none"
          >
            Capture the <br/>
            <span className="text-stroke">Moment</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
          >
            Professional photography & videography services for those who appreciate the art of storytelling through lens.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="w-full sm:w-auto">
                Book a Session
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" size="lg" className="w-full sm:w-auto group">
                View Portfolio <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Camera, title: "Photography", desc: "Portraits, Events, Weddings" },
              { icon: Video, title: "Videography", desc: "Cinematic Films, Highlights" },
              { icon: Star, title: "Art Direction", desc: "Creative Vision, Styling" },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group p-8 border border-white/10 hover:border-white/30 transition-colors duration-500 bg-zinc-950/50"
              >
                <service.icon className="w-10 h-10 text-white mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-display text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
              <p className="text-gray-400">A glimpse into our visual journey.</p>
            </div>
            <Link href="/portfolio" className="hidden md:flex items-center text-sm uppercase tracking-widest hover:text-gray-300 transition-colors">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Unsplash: Wedding */}
            <div className="aspect-[3/4] overflow-hidden group relative">
              <img 
                src="https://images.unsplash.com/photo-1511285560982-1351cdeb9821?q=80&w=1974&auto=format&fit=crop" 
                alt="Wedding" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="font-display text-2xl italic">Wedding</span>
              </div>
            </div>
            
            {/* Unsplash: Portrait */}
            <div className="aspect-[3/4] overflow-hidden group relative lg:-mt-12">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop" 
                alt="Portrait" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="font-display text-2xl italic">Portrait</span>
              </div>
            </div>

            {/* Unsplash: Architecture/Event */}
            <div className="aspect-[3/4] overflow-hidden group relative">
              <img 
                src="https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop" 
                alt="Architecture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="font-display text-2xl italic">Event</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/portfolio">
              <Button variant="outline" className="w-full">View All Works</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Ready to create something<br/>extraordinary?</h2>
          <Link href="/booking">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200">
              Book Your Date Now
            </Button>
          </Link>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      </section>
    </Layout>
  );
}
