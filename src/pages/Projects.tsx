/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <div className="pt-32 pb-40 px-12">
      <div className="max-w-[1440px] mx-auto">
        <header className="mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] text-artistic-mute mb-6 block font-bold">Portfolios</span>
          <h1 className="text-6xl md:text-8xl leading-[0.8] mb-12 tracking-tighter">
            Selected<br/><span className="italic ml-16 text-artistic-mute/60">Works.</span>
          </h1>
          <div className="h-[1px] w-24 bg-artistic-text" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-32">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 1 }}
              className="group"
            >
              <Link to={`/project/${project.id}`}>
                <div className="aspect-[16/10] overflow-hidden mb-10 bg-artistic-accent rounded-sm relative shadow-sm">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex flex-col space-y-6">
                  <div className="flex justify-between items-start">
                    <h2 className="text-4xl leading-tight font-serif italic text-artistic-mute">{project.title}</h2>
                    <span className="text-[10px] font-mono opacity-40 font-bold">/{idx + 1}</span>
                  </div>
                  
                  <div className="flex justify-between items-end border-b border-artistic-text/10 pb-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold mb-1">Context</span>
                      <span className="text-xs italic font-serif opacity-80">{project.category}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold mb-1">Location</span>
                      <span className="text-xs italic font-serif opacity-80">{project.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                     <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Explore Details</span>
                     <div className="w-12 h-px bg-artistic-text/20 group-hover:w-20 transition-all duration-500"></div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
