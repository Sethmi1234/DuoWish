import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      partnerColor: string;
      avatarUrl?: string;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    partnerColor?: string;
    avatarUrl?: string;
  }
}
