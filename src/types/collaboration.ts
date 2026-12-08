import type { CardPage } from './card';

export interface CursorPoint {
  x: number;
  y: number;
}

export interface PresenceState {
  cursor: CursorPoint | null;
  selectedElementId: string | null;
  activePage: CardPage;
  isTyping: boolean;
}

export interface UserMeta {
  id: string;
  info: {
    name: string;
    email: string;
    avatar?: string;
    color: string;
  };
}

export interface CollaboratorInfo {
  connectionId: number;
  id: string;
  name: string;
  color: string;
  avatar?: string;
  presence: PresenceState;
}
