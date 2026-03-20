export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  bloodGroup: string;
  emergencyContact: string;
  isAnonymous: boolean;
}

export interface EmergencyMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: number;
  priority: Priority;
  location: {
    lat: number;
    lng: number;
  };
  hops: number;
  isRelayed: boolean;
}

export interface MeshNode {
  id: string;
  name: string;
  distance: number;
  status: 'online' | 'offline' | 'relay';
  lastSeen: number;
  location: {
    lat: number;
    lng: number;
  };
}
