import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <div className="bg-black min-h-screen py-24 flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-8">Get in Touch</h1>
              <p className="text-gray-400 text-lg mb-12 max-w-md">
                We are always excited to discuss new projects and creative ideas. Drop us a line or visit our studio.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-zinc-900 p-3 rounded-none mr-6">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Email Us</h3>
                    <p className="text-gray-500">hello@shuttersurprise.com</p>
                    <p className="text-gray-500">bookings@shuttersurprise.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-zinc-900 p-3 rounded-none mr-6">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Call Us</h3>
                    <p className="text-gray-500">+1 (555) 000-0000</p>
                    <p className="text-gray-500">Mon-Fri: 9am - 6pm</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-zinc-900 p-3 rounded-none mr-6">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Visit Studio</h3>
                    <p className="text-gray-500">123 Creative Avenue</p>
                    <p className="text-gray-500">New York, NY 10012</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square md:aspect-[4/5] bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-center items-center text-center"
            >
              <div className="absolute top-0 right-0 p-8">
                <div className="w-24 h-24 border-r border-t border-white opacity-20" />
              </div>
              <div className="absolute bottom-0 left-0 p-8">
                <div className="w-24 h-24 border-l border-b border-white opacity-20" />
              </div>

              <h2 className="font-display text-4xl mb-8">Follow Our Journey</h2>
              <div className="flex gap-6">
                <a href="#" className="p-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-full">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="p-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-full">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="p-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-full">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
