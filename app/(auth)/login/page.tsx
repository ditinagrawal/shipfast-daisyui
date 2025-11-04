import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { LoginView } from "@/components/views/login-view";
import { auth } from "@/lib/auth";

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session) {
    redirect(session.user.name ? "/dashboard" : "/welcome");
  }
  return <LoginView />;
}
