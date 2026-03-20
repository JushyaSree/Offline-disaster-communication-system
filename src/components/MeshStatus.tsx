import React from 'react';
import { motion } from 'motion/react';
import { Bluetooth, Radio, Signal, Users, RefreshCw } from 'lucide-react';
import { MeshNode } from '../types';

interface MeshStatusProps {
  nodes: MeshNode[];
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const MeshStatus: React.FC<MeshStatusProps> = ({ nodes, onRefresh, isRefreshing }) => {
  return (
    <div className="flex flex-col space-y-4 p-6 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-xl">
            <Bluetooth className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Mesh Network</h3>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">P2P Bluetooth Low Energy</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 hover:bg-slate-200 rounded-full transition-colors"
        >
          <RefreshCw className={`w-5 h-5 text-slate-600 ${isRefreshing ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-1">
            <Signal className="w-4 h-4 text-green-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Nodes</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{nodes.length}</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-1">
            <Users className="w-4 h-4 text-blue-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Relay Points</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{nodes.filter(n => n.status === 'relay').length}</p>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nearby Devices</span>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${node.status === 'relay' ? 'bg-purple-500 animate-pulse' : 'bg-green-500'}`} />
                <div>
                  <p className="text-sm font-bold text-slate-800">{node.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                    {node.status} • {node.distance}m away
                  </p>
                </div>
              </div>
              <Radio className="w-4 h-4 text-slate-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
