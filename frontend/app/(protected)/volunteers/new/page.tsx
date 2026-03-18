"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email(),
  country_code: z.string().min(1, "Country code required"),
  mobile: z.string().min(6, "Mobile required"),
  status: z.enum(["active", "inactive"]),
  profile_image: z.any().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function NewVolunteerPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { country_code: "+1", status: "active" },
  });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      const fd = new FormData();
      fd.append("name", values.name);
      fd.append("email", values.email);
      fd.append("country_code", values.country_code);
      fd.append("mobile", values.mobile);
      fd.append("status", values.status);

      const file = (values as any).profile_image?.[0] as File | undefined;
      if (file) fd.append("profile_image", file);

      await api.post("/volunteers", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      router.push("/volunteers");
    } catch (e: any) {
      setServerError(e?.message ?? "Failed to create volunteer");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-semibold">Add Volunteer</div>
        <div className="mt-1 text-sm text-zinc-600">
          Create a new volunteer record.
        </div>
      </div>

      {serverError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      ) : null}

      <Card title="Form">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Name"
              placeholder="John Doe"
              {...register("name")}
              error={errors.name?.message}
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              {...register("email")}
              error={errors.email?.message}
            />
            <Input
              label="Country Code"
              placeholder="+1"
              {...register("country_code")}
              error={errors.country_code?.message}
            />
            <Input
              label="Mobile"
              placeholder="5551234567"
              {...register("mobile")}
              error={errors.mobile?.message}
            />
            <Select
              label="Status"
              {...register("status")}
              error={errors.status?.message}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
            <label className="block">
              <div className="mb-1 text-sm font-medium text-zinc-900">
                Profile Image
              </div>
              <input type="file" accept="image/*" {...register("profile_image")} />
              <div className="mt-1 text-xs text-zinc-600">Optional.</div>
            </label>
          </div>

          <div className="flex gap-2">
            <Button type="submit" isLoading={isSubmitting}>
              Create
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.push("/volunteers")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

