import { EmergencyMessage, MeshNode } from '../types';
import { encryptMessage } from './cryptoService';

class MeshService {
  private nodes: MeshNode[] = [];
  private messages: EmergencyMessage[] = [];
  private onMessageReceived: ((msg: EmergencyMessage) => void) | null = null;

  constructor() {
    // Simulate nearby nodes
    this.nodes = [
      { id: 'node-1', name: 'Relay Alpha', distance: 15, status: 'relay', lastSeen: Date.now(), location: { lat: 37.7749, lng: -122.4194 } },
      { id: 'node-2', name: 'Rescue Unit B', distance: 45, status: 'online', lastSeen: Date.now(), location: { lat: 37.7750, lng: -122.4180 } },
      { id: 'node-3', name: 'User 882', distance: 120, status: 'online', lastSeen: Date.now(), location: { lat: 37.7740, lng: -122.4200 } },
    ];
  }

  getNodes(): MeshNode[] {
    return this.nodes;
  }

  getMessages(): EmergencyMessage[] {
    return this.messages;
  }

  setCallback(callback: (msg: EmergencyMessage) => void) {
    this.onMessageReceived = callback;
  }

  sendSOS(userId: string, userName: string, location: { lat: number; lng: number }, content: string) {
    const encryptedContent = encryptMessage(content);
    const message: EmergencyMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: userId,
      senderName: userName,
      content: encryptedContent,
      timestamp: Date.now(),
      priority: 'HIGH',
      location,
      hops: 0,
      isRelayed: false,
    };

    this.messages.push(message);
    this.simulateRelay(message);
    return message;
  }

  private simulateRelay(message: EmergencyMessage) {
    // Simulate multi-hop relaying
    setTimeout(() => {
      const relayedMessage = { ...message, hops: message.hops + 1, isRelayed: true };
      if (this.onMessageReceived) {
        this.onMessageReceived(relayedMessage);
      }
    }, 1500);
  }

  simulateIncomingMessage() {
    const randomNode = this.nodes[Math.floor(Math.random() * this.nodes.length)];
    const message: EmergencyMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: randomNode.id,
      senderName: randomNode.name,
      content: encryptMessage(`Incoming report from ${randomNode.name}: Water levels rising.`),
      timestamp: Date.now(),
      priority: Math.random() > 0.5 ? 'MEDIUM' : 'LOW',
      location: randomNode.location,
      hops: 1,
      isRelayed: true,
    };

    this.messages.push(message);
    if (this.onMessageReceived) {
      this.onMessageReceived(message);
    }
  }
}

export const meshService = new MeshService();
