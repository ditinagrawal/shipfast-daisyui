import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { env } from "@/env";
import { transporter } from "@/lib/nodemailer";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await transporter.sendMail({
          from: '"ShipFast" <ditin.agrawal05@gmail.com>',
          to: email,
          subject: "Login to your ShipFast account",
          html: `<b>Click <a href="${url}">here</a> to login to your ShipFast account</b>`,
        });
      },
    }),
  ],
});
