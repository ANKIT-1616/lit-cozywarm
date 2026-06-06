import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Flame, Heart, Compass, Check, ArrowRight } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function SignatureMenu() {
  const [activeTab, setActiveTab] = useState<'tea' | 'beverage' | 'bite'>('tea');

  const categories = [
    { id: 'tea', label: 'Tea Collection', icon: Coffee },
    { id: 'beverage', label: 'Refreshing Beverages', icon: Compass },
    { id: 'bite', label: 'Quick Bites', icon: Flame }
  ];

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeTab);

  // Helper to get custom decorations for items
  const getItemIcon = (item: MenuItem) => {
    if (item.isChefSpecial) return <Flame className="h-4 w-4 text-rose-500 animate-pulse" />;
    if (item.isPopular) return <Heart className="h-4 w-4 text-amber-500 fill-amber-500" />;
    return <Check className="h-4 w-4 text-gold-accent" />;
  };

  return (
    <section
      id="menu"
      className="py-20 sm:py-28 bg-beige-light relative overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute top-12 left-12 w-[350px] h-[350px] bg-gold-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[350px] h-[350px] bg-forest/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="flex items-center justify-center space-x-2 animate-pulse mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-accent" />
            <span className="font-sans text-xs tracking-[0.25em] text-gold-accent font-bold uppercase">
              Handcrafted Culinary Experience
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-accent" />
          </div>
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-forest tracking-tight">
            Our Signature Menu
          </h2>
          <p className="font-sans text-sm sm:text-base text-forest-light/80 mt-4 leading-relaxed font-normal">
            Immerse yourself in authentic tastes. Each recipe is fine-tuned to capture the rich heritage of Rajasthan with modern café flair.
          </p>
        </div>

        {/* Tab Controls Selector */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="inline-flex flex-wrap p-1.5 bg-forest/5 rounded-2xl border border-forest/10 space-x-1 max-w-full justify-center">
            {categories.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2.5 px-4 sm:px-6 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 relative ${
                    isActive ? 'text-white' : 'text-forest hover:text-forest-light'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeMenuTab"
                      className="absolute inset-0 bg-forest rounded-xl z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <TabIcon className={`h-4.5 w-4.5 relative z-10 ${isActive ? 'text-gold-accent' : 'text-forest/70'}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 relative">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-forest/5 shadow-md shadow-forest/[0.02] hover:shadow-xl hover:shadow-forest/5 transition-all duration-300 relative group overflow-hidden"
                >
                  {/* Category Border Decorator */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-transparent group-hover:bg-gold-accent transition-all duration-300" />
                  
                  {/* Decorative faint shadow text in background of card */}
                  <div className="absolute right-4 bottom-4 font-serif text-8xl font-black text-forest/[0.015] select-none pointer-events-none group-hover:text-forest/[0.03] transition-colors duration-300">
                    {item.price}
                  </div>

                  {/* Badges / Header Row */}
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2 relative z-10">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 bg-beige-warm/60 rounded-lg flex items-center justify-center">
                        {getItemIcon(item)}
                      </div>
                      
                      {item.isChefSpecial && (
                        <span className="bg-rose-50 border border-rose-100 text-rose-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          Chef Special
                        </span>
                      )}
                      {item.isPopular && (
                        <span className="bg-amber-50 border border-amber-100 text-amber-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          Must Have
                        </span>
                      )}
                    </div>
                    
                    {/* Custom Copper Tag for pricing placeholder */}
                    <div className="bg-forest-light text-white font-serif font-black px-4.5 py-1.5 rounded-2xl border border-gold-accent/20 text-base shadow-sm group-hover:scale-105 transition-transform duration-300">
                      {item.price}
                    </div>
                  </div>

                  {/* Menu Item Detail */}
                  <div className="space-y-2 relative z-10">
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-forest group-hover:text-gold-accent transition-colors duration-200">
                      {item.name}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-forest-light leading-relaxed font-light min-h-[48px]">
                      {item.description}
                    </p>

                    {/* Metadata tags */}
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-3">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-beige-warm/40 text-[10px] font-bold tracking-wider uppercase text-forest/75 px-2.5 py-1 rounded-md"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Order / Query CTA Prompt */}
                  <div className="mt-6 pt-4 border-t border-forest/5 flex items-center justify-between text-xs font-semibold text-gold-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10">
                    <span className="font-sans tracking-widest uppercase">Freshly prepared daily</span>
                    <div className="flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                      <span>Order on Visit</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Highlight Banner / Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-24 p-6 sm:p-8 rounded-3xl bg-forest text-white border border-gold-accent/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#FAF5EE_1px,transparent_1px)] bg-[size:16px_16px]" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="font-serif text-lg font-bold text-gold-accent block italic">Dietary Notes & Customizations</span>
              <p className="font-sans text-xs sm:text-sm text-beige-warm/80 max-w-xl font-normal leading-relaxed">
                Prefer mineral water? Love extra butter on your bun? Need lactose-free alternatives or customized spice level for your Maggi/Chai? Simply request our barista. We make it exactly how you like it!
              </p>
            </div>
            <a
              href="#visit"
              className="px-6 py-3 bg-gold-accent text-forest font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-all duration-200 shrink-0 shadow-lg shadow-black/10"
            >
              Directions To Café
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
