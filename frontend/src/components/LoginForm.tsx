"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/login/actions";
import { SubmitButton } from "@/components/SubmitButton";

const inputStyle = "mt-2 block w-full rounded-md border border-hairline bg-background px-4 py-3 text-base";

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, { error: "" });

  return (
    <form action={formAction} className="mt-10 space-y-6" aria-label="Author login">
      <label className="block text-sm font-medium">
        Login
        <input name="login" type="text" required maxLength={128} autoComplete="username" autoCapitalize="none" className={inputStyle} />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input name="password" type="password" required maxLength={256} autoComplete="current-password" className={inputStyle} />
      </label>
      <div aria-live="polite" className="min-h-6 text-sm text-accent">
        {state.error && <p>{state.error}</p>}
      </div>
      <SubmitButton pendingLabel="Logging in…">Log in</SubmitButton>
    </form>
  );
}
