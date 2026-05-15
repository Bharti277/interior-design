/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveRight } from 'lucide-react';
import { PROJECTS } from '../constants';

export default function Home() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row px-12 pb-12 gap-12 min-h-[calc(100vh-6rem)]">
        {/* Left Section: Hero Composition */}
        <div className="w-full md:w-3/5 flex flex-col">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 bg-artistic-accent rounded-tl-[120px] overflow-hidden shadow-sm min-h-[400px]"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
              alt="Main Interior"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-artistic-text/20 to-transparent"></div>
            {/* Overlapping Metadata */}
            <div className="absolute bottom-10 left-10 text-white drop-shadow-md">
              <span className="text-[10px] uppercase tracking-widest block mb-2 opacity-80">Project 001</span>
              <h2 className="text-4xl font-serif italic">Elysian Residence</h2>
            </div>
          </motion.div>
          
          {/* Secondary Visuals Row */}
          <div className="h-40 mt-8 flex gap-8">
            <div className="w-1/2 bg-artistic-stone rounded-sm relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" 
                alt="Textural Study"
              />
              <div className="absolute bottom-4 left-4">
                <span className="text-[9px] uppercase tracking-widest text-artistic-text font-bold">Textural Study</span>
              </div>
            </div>
            <div className="w-1/2 bg-artistic-accent rounded-br-[60px] relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" 
                alt="Lighting Sequence"
              />
              <div className="absolute bottom-4 left-4">
                <span className="text-[9px] uppercase tracking-widest text-artistic-text font-bold">Lighting Sequence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Curated Details */}
        <div className="w-full md:w-2/5 flex flex-col justify-between py-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="text-[64px] lg:text-[84px] font-serif leading-[0.85] tracking-tight mb-8">
              Raw<br/><span className="italic ml-12 text-artistic-mute">Elegance.</span>
            </h1>
            <div className="h-[1px] w-24 bg-artistic-text mb-8"></div>
            <p className="text-sm leading-relaxed text-[#4A4A4A] max-w-[320px] font-light mb-12">
              A minimalist exploration of light and shadow within the context of bespoke architecture. Focused on honest materials and spatial continuity.
            </p>
            
            <div className="space-y-6 max-w-[320px]">
              <div className="flex justify-between items-end border-b border-artistic-text/10 pb-2">
                <span className="text-[10px] uppercase tracking-widest opacity-50 font-semibold">Specialization</span>
                <span className="text-xs font-serif italic">Interior Curation</span>
              </div>
              <div className="flex justify-between items-end border-b border-artistic-text/10 pb-2">
                <span className="text-[10px] uppercase tracking-widest opacity-50 font-semibold">Philosophy</span>
                <span className="text-xs font-serif italic">Quiet Luxury</span>
              </div>
              <div className="flex justify-between items-end border-b border-artistic-text/10 pb-2">
                <span className="text-[10px] uppercase tracking-widest opacity-50 font-semibold">Base</span>
                <span className="text-xs font-serif italic">Stockholm, SE</span>
              </div>
            </div>
          </motion.div>

          {/* Call to Action Area */}
          <div className="flex items-center gap-6 mt-12">
            <Link 
              to="/projects" 
              className="px-8 py-4 bg-artistic-text text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#2C2C2C] transition-colors"
            >
              View Portfolios
            </Link>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-tighter opacity-40 font-bold">Latest Work</span>
              <Link to="/project/elysian-residence" className="text-xs font-serif italic border-b border-artistic-text w-max">
                Elysian Residence
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Teaser (Refined) */}
      <section className="py-32 px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="relative order-2 md:order-1">
              <div className="aspect-[4/5] bg-artistic-accent rounded-sm overflow-hidden transform md:-rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop" 
                  alt="Architecture Details"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Absolute Element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-artistic-text/10 rounded-full hidden lg:block opacity-20"></div>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-[10px] uppercase tracking-[0.4em] text-artistic-mute mb-8 block font-bold">Our Manifesto</span>
              <h2 className="text-5xl md:text-6xl mb-8 leading-[0.9] tracking-tighter">
                Reduction is the ultimate<br/><span className="italic ml-8 opacity-60">sophistication.</span>
              </h2>
              <p className="text-sm text-artistic-text/70 leading-relaxed max-w-md mb-12 font-light">
                We believe that every line, every texture, and every shadow should serve a purpose. By removing the unnecessary, we allow the soul of the space to emerge. Our work is a dialogue between light, atmosphere, and the human experience.
              </p>
              <div className="pt-6 border-t border-artistic-text/10 flex items-center justify-between font-bold">
                <span className="text-[10px] uppercase tracking-widest opacity-40 italic">Est. MMXVI</span>
                <Link to="/studio" className="text-[10px] uppercase tracking-widest hover:italic border-b border-artistic-text pb-1">Read Philosophy</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-stone mb-4 block">Selection</span>
              <h2 className="text-4xl md:text-5xl">Featured Works</h2>
            </div>
            <Link to="/projects" className="hidden md:flex items-center space-x-2 text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
              <span>View All Projects</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Link to={`/project/${project.id}`}>
                  <div className="aspect-[4/5] overflow-hidden mb-6 bg-luxury-stone/10">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl mb-1">{project.title}</h3>
                      <p className="text-[10px] uppercase tracking-widest opacity-40">{project.category}</p>
                    </div>
                    <span className="text-[10px] font-mono opacity-30 mt-1">{project.year}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 bg-luxury-charcoal text-luxury-cream text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl mb-12 leading-tight">Ready to curate your <span className="italic">sanctuary</span>?</h2>
          <Link
            to="/contact"
            className="inline-block px-12 py-5 border border-luxury-cream/30 text-xs uppercase tracking-[0.4em] hover:bg-luxury-cream hover:text-luxury-charcoal transition-all duration-500"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
