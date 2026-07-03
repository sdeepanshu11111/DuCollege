import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID || "mock-google-id",
      clientSecret: process.env.AUTH_GOOGLE_SECRET || "mock-google-secret",
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "student@pgdav.du.ac.in" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        // Match credentials for demonstration/mock setup
        const email = credentials.email as string;
        const password = credentials.password as string;
        
        if (email.endsWith("@pgdav.du.ac.in") && password.length >= 6) {
          return {
            id: "user-1",
            name: email.split("@")[0].toUpperCase(),
            email: email,
            role: "student",
          };
        }
        
        // Mock Admin/Volunteer Account
        if (email === "admin@pgdav.du.ac.in" && password === "admin123") {
          return {
            id: "admin-1",
            name: "Admin User",
            email: email,
            role: "admin",
          };
        }
        
        if (email === "volunteer@pgdav.du.ac.in" && password === "vol123") {
          return {
            id: "vol-1",
            name: "Volunteer Support",
            email: email,
            role: "volunteer",
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role || "student";
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
  },
  secret: process.env.AUTH_SECRET || "fallback-secret-at-least-32-chars-long-for-local-dev",
});
