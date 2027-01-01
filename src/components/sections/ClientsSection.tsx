'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/siteConfig';

interface ClientItem {
  name: string;
  logo?: string;
  logoBg?: 'light' | 'dark';
  handle?: string;
  category: string;
  featured: boolean;
}

const clients: ClientItem[] = siteConfig.clients as ClientItem[];

export default function ClientsSection() {
  return (
    <section
      id="clients"
      aria-label="Clients"
      className="py-12 md:py-16 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto border-b border-white/[0.08]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
        <div className="flex flex-col space-y-2">
          <span className="font-mono text-xs tracking-widest text-white/40 uppercase flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-studio-cyan animate-pulse" />
            <span>CLIENTS &amp; COLLABORATIONS</span>
          </span>
          <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-tight text-white uppercase">
            Trusted By
          </h2>
        </div>
        <span className="font-mono text-[10px] sm:text-xs text-white/40 uppercase tracking-widest">
          {String(clients.length).padStart(2, '0')} // SELECTED CLIENTS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {clients.map((client, idx) => (
          <motion.div
            key={client.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className={`group relative rounded-2xl p-5 sm:p-6 border transition-all duration-300 flex flex-col justify-between gap-4 ${
              client.featured
                ? 'sm:col-span-2 lg:col-span-2 bg-surface/60 border-studio-cyan/30 hover:border-studio-cyan/60 shadow-[0_0_30px_rgba(0,194,203,0.08)]'
                : 'bg-surface/40 border-white/[0.08] hover:border-white/20'
            }`}
          >
            {client.logo ? (
              <div
                className={`flex w-full ${
                  client.featured
                    ? 'flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 h-full'
                    : 'flex-col space-y-4'
                }`}
              >
                <div
                  className={`rounded-xl px-5 h-20 flex items-center justify-center shrink-0 shadow-sm border ${
                    client.logoBg === 'dark'
                      ? 'bg-black border-white/15'
                      : 'bg-white border-white/10'
                  } ${
                    client.featured ? 'py-3.5 sm:h-24 sm:px-7 sm:min-w-[240px]' : 'py-2'
                  }`}
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className={`w-auto max-w-full object-contain ${
                      client.featured ? 'max-h-12 sm:max-h-14' : 'max-h-16'
                    }`}
                  />
                </div>
                <div className="flex flex-col space-y-1 min-w-0">
                  <span
                    className={`font-mono text-[10px] tracking-widest uppercase ${
                      client.featured
                        ? 'text-studio-cyan'
                        : 'text-white/40 group-hover:text-studio-cyan transition-colors'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} // {client.featured ? 'FEATURED CLIENT' : 'CLIENT'}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight truncate">
                    {client.name}
                  </h3>
                  <span className="font-mono text-[11px] text-white/50 uppercase tracking-wider">
                    {client.category}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full space-y-4 w-full">
                <div className="h-20 rounded-xl px-5 flex items-center justify-center bg-white/[0.03] border border-white/[0.06]">
                  <span className="font-display font-black text-lg sm:text-xl tracking-tight text-white/80 uppercase">
                    {client.name}
                  </span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-white/40 group-hover:text-studio-cyan transition-colors">
                    {String(idx + 1).padStart(2, '0')} // CLIENT
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                    {client.name}
                  </h3>
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 font-mono text-[11px] text-white/50">
                    {client.handle && (
                      <span className="text-white/70">{client.handle}</span>
                    )}
                    {client.handle && <span className="text-white/25">•</span>}
                    <span className="uppercase tracking-wider">{client.category}</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
