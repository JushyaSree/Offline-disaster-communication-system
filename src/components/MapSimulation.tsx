import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Map as MapIcon, Layers } from 'lucide-react';
import { MeshNode } from '../types';

interface MapSimulationProps {
  nodes: MeshNode[];
  userLocation: { lat: number; lng: number };
}

export const MapSimulation: React.FC<MapSimulationProps> = ({ nodes, userLocation }) => {
  return (
    <div className="relative w-full h-96 bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden shadow-inner">
      {/* Simulated Grid Map Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full grid grid-cols-12 grid-rows-12 border-slate-900 border-opacity-20">
          {Array.from({ length: 144 }).map((_, i) => (
            <div key={i} className="border border-slate-900 border-opacity-10" />
          ))}
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
        <button className="p-2 bg-white rounded-xl shadow-md hover:bg-slate-50 transition-colors">
          <Layers className="w-5 h-5 text-slate-600" />
        </button>
        <button className="p-2 bg-white rounded-xl shadow-md hover:bg-slate-50 transition-colors">
          <Navigation className="w-5 h-5 text-blue-600" />
        </button>
      </div>

      {/* User Location Marker */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="relative">
          <div className="absolute -inset-4 bg-blue-500/20 rounded-full animate-ping" />
          <div className="p-3 bg-blue-600 rounded-full border-4 border-white shadow-xl">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-blue-600 text-white text-[10px] font-black rounded-lg whitespace-nowrap uppercase tracking-widest">
            YOU (OFFLINE)
          </div>
        </div>
      </motion.div>

      {/* Nearby Nodes Markers */}
      {nodes.map((node, index) => {
        // Simple positioning logic for simulation
        const top = 50 + (Math.sin(index * 2) * 30);
        const left = 50 + (Math.cos(index * 2) * 30);
        
        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            style={{ top: `${top}%`, left: `${left}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="group relative cursor-pointer">
              <div className={`p-2 rounded-full border-2 border-white shadow-lg transition-transform group-hover:scale-110 ${
                node.status === 'relay' ? 'bg-purple-500' : 'bg-green-500'
              }`}>
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-slate-900 text-white text-[8px] font-bold px-2 py-1 rounded whitespace-nowrap">
                  {node.name} ({node.distance}m)
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Map Overlay Info */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="px-3 py-2 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center space-x-3">
          <MapIcon className="w-4 h-4 text-white" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Disaster Area Map (Simulated)</span>
        </div>
        <div className="px-3 py-2 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Network Active</span>
        </div>
      </div>
    </div>
  );
};
