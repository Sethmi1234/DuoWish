import type { NextAuthConfig } from 'next-auth';

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret:
    process.env.AUTH_SECRET ||
    'cardtogether-dev-fallback-secret-replace-in-production',
  trustHost: true,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const protectedPrefixes = ['/dashboard', '/editor', '/profile'];
      const isProtected = protectedPrefixes.some((prefix) =>
        nextUrl.pathname.startsWith(prefix)
      );

      if (isProtected && !isLoggedIn) {
        const loginUrl = new URL('/login', nextUrl);
        loginUrl.searchParams.set(
          'callbackUrl',
          `${nextUrl.pathname}${nextUrl.search}`
        );
        return Response.redirect(loginUrl);
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.partnerColor = user.partnerColor ?? '#7B2638';
        token.avatarUrl = user.avatarUrl ?? '';
      }
      if (trigger === 'update' && session) {
        if (typeof session.name === 'string') token.name = session.name;
        if (typeof session.partnerColor === 'string') {
          token.partnerColor = session.partnerColor;
        }
        if (typeof session.avatarUrl === 'string') {
          token.avatarUrl = session.avatarUrl;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) || '';
        session.user.partnerColor = (token.partnerColor as string) || '#7B2638';
        session.user.avatarUrl = (token.avatarUrl as string) || '';
      }
      return session;
    },
  },
  providers: [],
};
