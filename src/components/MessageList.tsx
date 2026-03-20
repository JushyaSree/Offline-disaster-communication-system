import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, MessageSquare, Clock, MapPin, Share2, Lock } from 'lucide-react';
import { EmergencyMessage } from '../types';
import { decryptMessage } from '../services/cryptoService';

interface MessageListProps {
  messages: EmergencyMessage[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  return (
    <div className="flex flex-col space-y-6 p-8 bg-slate-900 rounded-3xl border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-white/10 rounded-2xl">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight uppercase">Mesh Communications</h2>
            <p className="text-xs text-white/50 font-medium tracking-widest uppercase">Decrypted Local Traffic</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 px-3 py-1 bg-white/10 rounded-full border border-white/5">
          <Lock className="w-3 h-3 text-green-400" />
          <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">AES Encrypted</span>
        </div>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4 opacity-30">
              <MessageSquare className="w-12 h-12 text-white" />
              <p className="text-sm font-bold text-white uppercase tracking-widest">No mesh traffic detected</p>
            </div>
          ) : (
            messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`relative p-5 rounded-2xl border-2 transition-all ${
                  msg.priority === 'HIGH' 
                    ? 'bg-red-500/10 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' 
                    : msg.priority === 'MEDIUM'
                    ? 'bg-orange-500/10 border-orange-500/30'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      msg.priority === 'HIGH' ? 'bg-red-500' : 'bg-white/10'
                    }`}>
                      {msg.priority === 'HIGH' ? <AlertTriangle className="w-5 h-5 text-white" /> : <MessageSquare className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase tracking-tight">{msg.senderName}</p>
                      <div className="flex items-center space-x-2 text-[10px] text-white/40 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                  {msg.isRelayed && (
                    <div className="flex items-center space-x-1 px-2 py-1 bg-white/10 rounded-lg border border-white/5">
                      <Share2 className="w-3 h-3 text-blue-400" />
                      <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">{msg.hops} Hops</span>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-black/20 rounded-xl border border-white/5 mb-3">
                  <p className="text-sm text-white/90 font-medium leading-relaxed">
                    {decryptMessage(msg.content)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[10px] text-white/40 font-bold uppercase tracking-widest">
                    <MapPin className="w-3 h-3" />
                    <span>{msg.location.lat.toFixed(4)}, {msg.location.lng.toFixed(4)}</span>
                  </div>
                  <div className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                    msg.priority === 'HIGH' ? 'bg-red-500 text-white' : 'bg-white/10 text-white/60'
                  }`}>
                    {msg.priority} PRIORITY
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
