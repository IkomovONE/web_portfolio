"use server";

import { redirect } from "next/navigation";
import { attemptAuthorLogin, authorLoginKeys } from "@/lib/auth";

export interface LoginState {
  error: string;
}

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const login = String(formData.get("login") || "");
  const password = String(formData.get("password") || "");
  const result = await attemptAuthorLogin(login, password, await authorLoginKeys());
  if (result.ok) redirect("/admin/home");
  return { error: result.error };
}

export async function logoutAction() {
  const { destroyAuthorSession } = await import("@/lib/auth");
  await destroyAuthorSession();
  redirect("/login");
}
