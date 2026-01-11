
export enum AppView {
  DASHBOARD = 'dashboard',
  CHAT = 'chat',
  MEDIA = 'media',
  COMMANDS = 'commands',
  PLUGINS = 'plugins',
  SCAN = 'scan',
  SETTINGS = 'settings',
  DEPLOY = 'deploy'
}

export interface Message {
  id: string;
  role: 'user' | 'bot' | 'system';
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'audio';
  mediaUrl?: string;
}

export interface BotCommand {
  trigger: string;
  description: string;
  category: 'General' | 'Media' | 'Group' | 'Tools' | 'Admin' | 'Owner' | 'Fun';
  usage: string;
}

export interface SystemStats {
  cpu: number;
  ram: number;
  uptime: string;
  activeUsers: number;
}

export interface Plugin {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  enabled: boolean;
  category: 'Utility' | 'Fun' | 'Protection' | 'AI';
}
