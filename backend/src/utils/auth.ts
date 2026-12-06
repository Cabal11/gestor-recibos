import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../lib/prisma.ts"; // your prisma client instance

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL!,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  trustedOrigins: [`${process.env.FRONTEND_URL}`],
  // advanced: {
  //   defaultCookieAttributes: {
  //     sameSite: "lax",
  //     secure: true,
  //     httpOnly: true,
  //   },
  // },
});


