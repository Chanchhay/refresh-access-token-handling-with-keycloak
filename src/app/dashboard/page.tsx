// @/app/dashboard/page.tsx
import { auth } from "@/src/lib/auth";
import { headers } from "next/headers";

export default async function DashboardPage() {
    // Better Auth reads the cookie synced by the middleware
    const tokenData = await auth.api.getAccessToken({
        headers: await headers(),
        body: {
            providerId: "keycloak",
        },
    });

    if (!tokenData?.accessToken) {
        return <div>Unauthorized. Please log in again.</div>;
    }

    console.log(
        `[Better Auth Token]: ...${tokenData.accessToken.substring(0, 15)}`,
    );

    // Pass the valid Keycloak JWT to Spring Boot
    const res = await fetch("http://localhost:8080/api/v1/me", {
        headers: {
            Authorization: `Bearer ${tokenData.accessToken}`,
        },
        cache: "no-store"
    });

    if (!res.ok) return <div>Failed to load backend data</div>;
    const data = await res.json();

    console.log(data);

    return (
        <main>
            Backend Data: {JSON.stringify(data)}
            <h1> Better Auth Token: ...${tokenData.accessToken}</h1>
        </main>
    );
}
