import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "@/utils/db";

export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        remember: { label: "Remember", type: "text" },
      },
      async authorize(credentials: any) {
        try {
          const user = await prisma.user.findFirst({
            where: { email: credentials.email },
          });

          if (user) {
            const isPasswordCorrect = await bcrypt.compare(
              credentials.password,
              user.password!
            );
            if (isPasswordCorrect) {
              return {
                ...user,
                remember: credentials.remember === "true",
              };
            }
          }
        } catch (err: any) {
          throw new Error(err);
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "credentials") {
        return true;
      }
      return false;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = (user as any).id;
        token.email = (user as any).email;
        token.name = (user as any).name;
        token.remember = (user as any).remember;
        token.loginTime = Date.now(); // store login timestamp
      }

      // 🔥 If remember is false → expire after 1 day
   
        const oneDay = 24 * 60 * 60 * 1000;
        const thirtyDay = 30 * 24 * 60 * 60 * 1000;

        const isExpired =
          Date.now() - (token.loginTime as number) > (token.remember ? thirtyDay : oneDay);

        if (isExpired) {
          return null as any
        }

      return token;
    },

    async session({ session, token }) {
      session.user = token
      return session;
    },
  },
};
