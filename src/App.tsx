import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Settings, 
  Map as MapIcon, 
  MessageSquare, 
  Radio, 
  LayoutDashboard, 
  WifiOff, 
  Battery, 
  SignalHigh,
  Menu,
  X,
  Info
} from 'lucide-react';
import { UserProfile, EmergencyMessage, MeshNode } from './types';
import { meshService } from './services/meshService';
import { SOSButton } from './components/SOSButton';
import { MeshStatus } from './components/MeshStatus';
import { MapSimulation } from './components/MapSimulation';
import { ProfileForm } from './components/ProfileForm';
import { MessageList } from './components/MessageList';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sos' | 'map' | 'messages' | 'profile' | 'diagram'>('sos');
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('user_profile');
    return saved ? JSON.parse(saved) : {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      phone: '',
      bloodGroup: '',
      emergencyContact: '',
      isAnonymous: false,
    };
  });

  const [nodes, setNodes] = useState<MeshNode[]>([]);
  const [messages, setMessages] = useState<EmergencyMessage[]>([]);
  const [isSendingSOS, setIsSendingSOS] = useState(false);
  const [isSOSSent, setIsSOSSent] = useState(false);
  const [isRefreshingMesh, setIsRefreshingMesh] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [userLocation] = useState({ lat: 37.7749, lng: -122.4194 });

  useEffect(() => {
    setNodes(meshService.getNodes());
    setMessages(meshService.getMessages());

    meshService.setCallback((msg) => {
      setMessages((prev) => [msg, ...prev]);
      // Play alert sound simulation
      if (msg.priority === 'HIGH') {
        console.log('🚨 HIGH PRIORITY ALERT RECEIVED');
      }
    });

    // Simulate periodic incoming messages
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        meshService.simulateIncomingMessage();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleSaveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('user_profile', JSON.stringify(newProfile));
    setActiveTab('sos');
  };

  const handleSOS = useCallback(() => {
    if (!profile.name && !profile.isAnonymous) {
      setActiveTab('profile');
      return;
    }

    setIsSendingSOS(true);
    setTimeout(() => {
      const msg = meshService.sendSOS(
        profile.id,
        profile.isAnonymous ? `User-${profile.id.substr(0, 4)}` : profile.name,
        userLocation,
        `EMERGENCY SOS: I need immediate assistance at my location.`
      );
      setMessages((prev) => [msg, ...prev]);
      setIsSendingSOS(false);
      setIsSOSSent(true);
      setTimeout(() => setIsSOSSent(false), 5000);
    }, 2000);
  }, [profile, userLocation]);

  const handleRefreshMesh = () => {
    setIsRefreshingMesh(true);
    setTimeout(() => {
      setNodes(meshService.getNodes());
      setIsRefreshingMesh(false);
    }, 1500);
  };

  const navItems = [
    { id: 'sos', label: 'SOS', icon: ShieldAlert, color: 'text-red-600' },
    { id: 'map', label: 'Map', icon: MapIcon, color: 'text-blue-600' },
    { id: 'messages', label: 'Chat', icon: MessageSquare, color: 'text-purple-600' },
    { id: 'profile', label: 'Profile', icon: Settings, color: 'text-slate-600' },
    { id: 'diagram', label: 'System', icon: LayoutDashboard, color: 'text-emerald-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative">
      {/* Status Bar Simulation */}
      <div className="bg-slate-900 text-white px-6 py-2 flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <WifiOff className="w-3 h-3 text-red-500" />
            <span className="text-red-500">OFFLINE</span>
          </div>
          <div className="flex items-center space-x-1">
            <Radio className="w-3 h-3 text-blue-400 animate-pulse" />
            <span className="text-blue-400">MESH ACTIVE</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <SignalHigh className="w-3 h-3 text-green-400" />
            <span>BLE v5.0</span>
          </div>
          <div className="flex items-center space-x-1">
            <Battery className="w-3 h-3 text-green-400" />
            <span>88%</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white px-6 py-4 flex justify-between items-center border-b border-slate-200 shadow-sm z-30">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-900 rounded-xl">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter uppercase leading-none">ODCS</h1>
            <p className="text-[8px] font-bold text-slate-400 tracking-widest uppercase">Disaster Comm System</p>
          </div>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'sos' && (
            <motion.div
              key="sos"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <SOSButton onSOS={handleSOS} isSending={isSendingSOS} isSent={isSOSSent} />
              <MeshStatus nodes={nodes} onRefresh={handleRefreshMesh} isRefreshing={isRefreshingMesh} />
              
              <div className="p-6 bg-blue-600 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                  <Info className="w-32 h-32" />
                </div>
                <h3 className="text-lg font-black uppercase mb-2">Mesh Networking</h3>
                <p className="text-xs font-medium opacity-90 leading-relaxed">
                  Your device is currently acting as a node in the local mesh network. 
                  Messages are relayed automatically between devices using BLE.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <MapSimulation nodes={nodes} userLocation={userLocation} />
              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-black uppercase text-slate-900">Nearby Activity</h3>
                <div className="space-y-3">
                  {nodes.map(node => (
                    <div key={node.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${node.status === 'relay' ? 'bg-purple-500' : 'bg-green-500'}`} />
                        <span className="text-sm font-bold text-slate-800">{node.name}</span>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase">{node.distance}m</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <MessageList messages={messages} />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ProfileForm profile={profile} onSave={handleSaveProfile} />
            </motion.div>
          )}

          {activeTab === 'diagram' && (
            <motion.div
              key="diagram"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ArchitectureDiagram />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white/80 backdrop-blur-xl border-t border-slate-200 px-4 py-3 fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 flex justify-around items-center rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`flex flex-col items-center p-2 rounded-2xl transition-all duration-300 ${
              activeTab === item.id ? 'bg-slate-100 scale-110' : 'opacity-40 hover:opacity-100'
            }`}
          >
            <item.icon className={`w-6 h-6 ${activeTab === item.id ? item.color : 'text-slate-600'}`} />
            <span className={`text-[8px] font-black mt-1 uppercase tracking-widest ${
              activeTab === item.id ? item.color : 'text-slate-600'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute right-0 top-0 bottom-0 w-64 bg-white z-50 shadow-2xl p-8 flex flex-col"
            >
              <div className="flex-1 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">System Info</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <WifiOff className="w-5 h-5 text-red-500" />
                      <span className="text-sm font-bold">Offline Mode</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Radio className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-bold">Mesh Relay: ON</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <SignalHigh className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold">BLE Scanning...</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">About ODCS</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    The Offline Disaster Communication System uses Bluetooth Low Energy to create a peer-to-peer mesh network.
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
                  Hackathon Prototype v1.0
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0,0,0,0.2);
        }
      `}} />
    </div>
  );
};

export default App;
