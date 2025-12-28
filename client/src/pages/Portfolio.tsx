import { Layout } from "@/components/Layout";
import { useState } from "react";
import { usePortfolioItems } from "@/hooks/use-portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

const CATEGORIES = ["All", "Wedding", "Portrait", "Event", "Nature", "Videography"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const { data: items, isLoading } = usePortfolioItems();

  // If no items in DB, show some placeholders for demonstration
  const displayItems = items && items.length > 0 ? items : [
    { id: 101, title: "Urban Solitude", category: "Portrait", imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop" },
    { id: 102, title: "Ethereal Bride", category: "Wedding", imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" },
    { id: 103, title: "Night City", category: "Event", imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop" },
    { id: 104, title: "Mountain Peak", category: "Nature", imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop" },
    { id: 105, title: "Studio Light", category: "Portrait", imageUrl: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=1974&auto=format&fit=crop" },
    { id: 106, title: "Cinema Style", category: "Videography", imageUrl: "https://images.unsplash.com/photo-1579187702555-45558d601d43?q=80&w=2070&auto=format&fit=crop" },
  ];

  const filteredItems = filter === "All" 
    ? displayItems 
    : displayItems.filter(item => item.category === filter);

  return (
    <Layout>
      <div className="bg-black min-h-screen pb-24">
        <div className="container mx-auto px-6 pt-12 pb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-gray-400 max-w-xl mx-auto mb-12">
              Explore our curated collection of moments frozen in time.
            </p>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`
                    px-6 py-2 rounded-full border transition-all duration-300
                    ${filter === cat 
                      ? "bg-white text-black border-white font-medium" 
                      : "bg-transparent text-gray-500 border-zinc-800 hover:border-white/50 hover:text-white"
                    }
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-white" />
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-zinc-900 relative">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <span className="text-xs uppercase tracking-widest text-gray-400 mb-2">{item.category}</span>
                        <h3 className="font-display text-2xl text-white italic">{item.title}</h3>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {filteredItems.length === 0 && !isLoading && (
            <div className="text-center py-20 text-gray-500">
              No items found in this category.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
