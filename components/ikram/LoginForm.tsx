"use client";

import { useActionState } from "react";
import { login } from "@/app/ikram/actions";

const initialState = { error: null as string | null };

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="id" className="text-sm font-medium text-navy">
          ID
        </label>
        <input
          id="id"
          name="id"
          type="text"
          required
          autoComplete="username"
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="password" className="text-sm font-medium text-navy">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm w-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
