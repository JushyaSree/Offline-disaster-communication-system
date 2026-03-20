import React from 'react';
import { motion } from 'motion/react';
import { User, Bluetooth, Network, MapPin, Cloud, ArrowDown } from 'lucide-react';

const DiagramNode = ({ icon: Icon, title, desc, color, delay }: { icon: any, title: string, desc: string, color: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={`flex flex-col items-center p-4 rounded-xl border-2 ${color} w-full max-w-xs shadow-lg bg-white/5 backdrop-blur-sm`}
  >
    <div className={`p-3 rounded-full mb-3 ${color.replace('border-', 'bg-').replace('/50', '/20')}`}>
      <Icon className={`w-8 h-8 ${color.replace('border-', 'text-').replace('/50', '')}`} />
    </div>
    <h3 className="font-bold text-lg mb-1">{title}</h3>
    <p className="text-xs text-center opacity-70">{desc}</p>
  </motion.div>
);

const Connector = ({ delay }: { delay: number }) => (
  <motion.div
    initial={{ scaleY: 0, opacity: 0 }}
    animate={{ scaleY: 1, opacity: 1 }}
    transition={{ delay, duration: 0.5 }}
    className="flex flex-col items-center py-2"
  >
    <ArrowDown className="text-gray-400 w-6 h-6" />
  </motion.div>
);

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="flex flex-col items-center py-12 px-4 space-y-2 bg-slate-900 rounded-3xl overflow-hidden">
      <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">System Architecture</h2>
      
      <DiagramNode 
        icon={User} 
        title="USER (Mobile App)" 
        desc="Send SOS • Share location" 
        color="border-blue-500/50" 
        delay={0.1}
      />
      
      <Connector delay={0.3} />
      
      <DiagramNode 
        icon={Bluetooth} 
        title="BLUETOOTH (BLE)" 
        desc="Device discovery • Message exchange" 
        color="border-orange-500/50" 
        delay={0.5}
      />
      
      <Connector delay={0.7} />
      
      <DiagramNode 
        icon={Network} 
        title="MESH NETWORK" 
        desc="Multi-device relay • Extends range" 
        color="border-purple-500/50" 
        delay={0.9}
      />
      
      <Connector delay={1.1} />
      
      <DiagramNode 
        icon={MapPin} 
        title="SOS + LOCATION DATA" 
        desc="Emergency message + GPS • Priority alerts" 
        color="border-red-500/50" 
        delay={1.3}
      />
      
      <Connector delay={1.5} />
      
      <DiagramNode 
        icon={Cloud} 
        title="CLOUD (Firebase)" 
        desc="Sync when online • Store rescue data" 
        color="border-gray-500/50" 
        delay={1.7}
      />
    </div>
  );
};
