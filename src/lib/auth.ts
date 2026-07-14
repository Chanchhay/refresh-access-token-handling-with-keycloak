import { PrismaClient } from "@prisma/client";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { genericOAuth, keycloak } from "better-auth/plugins";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: `${process.env.DATABASE_URL}`,
    }),
});

export const auth = betterAuth({
    baseURL: "http://localhost:3000/",
    // account: {
    //     storeStateStrategy: "cookie",
    //     storeAccountCookie: true,
    // },
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    plugins: [
        genericOAuth({
            config: [
                keycloak({
                    clientId: `${process.env.KEYCLOAK_CLIENT_ID}`,
                    clientSecret: "",
                    issuer: `${process.env.KEYCLOAK_ISSUER}`,
                    redirectURI: `${process.env.BETTER_AUTH_URL}/api/auth/oauth2/callback/keycloak`,
                    pkce: true,
                    scopes: ["openid", "profile", "email", "offline_access"],
                }),
            ],
        }),
    ],
});
