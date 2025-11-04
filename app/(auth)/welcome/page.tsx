import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { WelcomeView } from "@/components/views/welcome-view";
import { auth } from "@/lib/auth";

export default async function WelcomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) redirect("/login");
  if (session?.user.name) redirect("/dashboard");
  return <WelcomeView />;
}
