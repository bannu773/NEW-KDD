import { ReactNode } from 'react';

export enum AppView {
  LANDING = 'LANDING',
  GEMINI_CHAT = 'GEMINI_CHAT',
  DASHBOARD = 'DASHBOARD',
  TASKS = 'TASKS',
  CLOUD = 'CLOUD',
  CALENDAR = 'CALENDAR',
  DEV_TOOLS = 'DEV_TOOLS',
  SETTINGS = 'SETTINGS'
}

export interface AppDefinition {
  id: AppView;
  title: string;
  description: string;
  icon: ReactNode;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}