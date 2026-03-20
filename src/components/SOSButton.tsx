import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

interface SOSButtonProps {
  onSOS: () => void;
  isSending: boolean;
  isSent: boolean;
}

export const SOSButton: React.FC<SOSButtonProps> = ({ onSOS, isSending, isSent }) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8 bg-red-50/50 rounded-3xl border border-red-100 shadow-inner">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black text-red-600 tracking-tighter uppercase">Emergency SOS</h2>
        <p className="text-sm text-red-400 font-medium">Tap and hold to broadcast your location</p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onClick={onSOS}
        disabled={isSending || isSent}
        className={`relative w-48 h-48 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
          isSent ? 'bg-green-500' : 'bg-red-600 hover:bg-red-700 active:bg-red-800'
        } ${isSending ? 'opacity-80 cursor-not-allowed' : ''}`}
      >
        <AnimatePresence mode="wait">
          {isSending ? (
            <motion.div
              key="sending"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex flex-col items-center"
            >
              <Loader2 className="w-16 h-16 text-white animate-spin" />
              <span className="text-white font-bold mt-2">BROADCASTING...</span>
            </motion.div>
          ) : isSent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex flex-col items-center"
            >
              <CheckCircle2 className="w-16 h-16 text-white" />
              <span className="text-white font-bold mt-2">SOS SENT!</span>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex flex-col items-center"
            >
              <AlertCircle className="w-20 h-20 text-white" />
              <span className="text-white font-black text-2xl mt-2 tracking-widest">SOS</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing effect */}
        {!isSent && !isSending && (
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-full bg-red-600 -z-10"
          />
        )}
      </motion.button>

      <div className="flex items-center space-y-1 flex-col">
        <div className="flex items-center space-x-2 px-3 py-1 bg-red-100 rounded-full">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">High Priority Mode Active</span>
        </div>
      </div>
    </div>
  );
};
