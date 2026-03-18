"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      // Expected backend response: { token: "..." }
      const res = await api.post("/auth/login", values);
      const token = res.data?.token;
      if (!token) throw new Error("Token missing in response");
      setToken(token);
      router.replace("/dashboard");
    } catch (e: any) {
      setServerError(e?.message ?? "Login failed");
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-50 via-white to-zinc-100" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-zinc-900/5 blur-3xl" />
      <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-zinc-900/5 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl border border-zinc-200/70 bg-white/80 p-6 shadow-xl shadow-zinc-900/5 backdrop-blur">
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-xl font-semibold tracking-tight">
                Volunteer Management
              </div>
              <div className="mt-0.5 text-xs text-zinc-600">
                Admin login
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-zinc-600">
            Sign in to manage volunteers.
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="admin@example.com"
            {...register("email")}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
            error={errors.password?.message}
          />

          {serverError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {serverError}
            </div>
          ) : null}

          <Button className="w-full" type="submit" isLoading={isSubmitting}>
            Login
          </Button>
        </form>
      </div>
    </div>
    </div>
  );
}

