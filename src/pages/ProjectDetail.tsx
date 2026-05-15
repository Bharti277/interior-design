/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../constants';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-40 flex flex-col items-center">
        <h1 className="text-4xl mb-8">Project not found</h1>
        <Link to="/projects" className="uppercase tracking-widest text-xs border-b border-luxury-charcoal pb-1">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen">
      {/* Back Button */}
      <div className="max-w-[1440px] mx-auto px-12 py-12">
        <button 
          onClick={() => navigate('/projects')}
          className="group flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 hover:opacity-100 transition-opacity"
        >
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
          <span>Index</span>
        </button>
      </div>

      {/* Main Image with Theme Borders */}
      <section className="px-12 mb-32">
        <div className="max-w-[1440px] mx-auto h-[75vh] relative rounded-tl-[120px] rounded-br-[60px] overflow-hidden shadow-lg bg-artistic-accent">
          <motion.img
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Info Grid */}
      <section className="px-12 mb-40">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
            <div className="md:col-span-7">
              <span className="text-[10px] uppercase tracking-[0.4em] text-artistic-mute mb-8 block font-bold">Portfolio Case Reference</span>
              <h1 className="text-6xl md:text-8xl leading-[0.8] mb-12 tracking-tighter">
                {project.title.split(' ')[0]}<br/>
                <span className="italic ml-16 text-artistic-mute/60">{project.title.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="text-lg md:text-xl font-light text-artistic-text/80 leading-relaxed mb-16 max-w-xl">
                {project.description}
              </p>
              
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-artistic-text/10 pb-4">
                  <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Location Scope</span>
                  <span className="text-sm font-serif italic">{project.location}</span>
                </div>
                <div className="flex justify-between items-end border-b border-artistic-text/10 pb-4">
                  <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Commission Sector</span>
                  <span className="text-sm font-serif italic">{project.category}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 self-start bg-white p-12 shadow-xl rounded-sm border border-artistic-text/5 transform md:translate-y-24">
              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold mb-2">Cycle</span>
                    <span className="text-base font-serif italic">{project.year}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold mb-2">Metrics</span>
                    <span className="text-base font-serif italic">320 m²</span>
                  </div>
                </div>
                <div className="h-[1px] w-full bg-artistic-text/5" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold mb-2">Documentation</span>
                  <span className="text-base font-serif italic opacity-60">Visuals by Elena Ricci</span>
                </div>
                <Link to="/contact" className="block w-full py-5 bg-artistic-text text-white text-[10px] uppercase tracking-[0.3em] font-bold text-center hover:bg-artistic-mute transition-colors">
                  Initiate Inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.galleryUrls && project.galleryUrls.length > 0 && (
        <section className="px-12 mb-40">
          <div className="max-w-[1440px] mx-auto space-y-24">
            {project.galleryUrls.map((url, idx) => (
              <div key={idx} className={`w-full aspect-video overflow-hidden rounded-sm bg-artistic-accent ${idx % 2 === 0 ? 'md:pr-32' : 'md:pl-32'}`}>
                <img 
                  src={url} 
                  alt={`${project.title} detail ${idx + 1}`} 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Next Flow */}
      <section className="py-40 bg-white border-t border-artistic-text/5">
        <div className="max-w-[1440px] mx-auto px-12 text-center">
          <span className="text-[10px] uppercase tracking-[0.5em] text-artistic-mute mb-10 block font-bold">Upcoming View</span>
          <Link 
            to={`/project/${PROJECTS[(PROJECTS.findIndex(p => p.id === project.id) + 1) % PROJECTS.length].id}`}
            className="group inline-block"
          >
            <h2 className="text-5xl md:text-7xl group-hover:italic group-hover:opacity-60 transition-all duration-700 tracking-tighter">
              {PROJECTS[(PROJECTS.findIndex(p => p.id === project.id) + 1) % PROJECTS.length].title}
            </h2>
          </Link>
        </div>
      </section>
    </div>
  );
}
