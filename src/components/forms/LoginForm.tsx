"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

// Definisi skema validasi untuk form login
const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const { login } = useAuth(); // Pastikan hook useAuth() sudah benar dan menyediakan fungsi login

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      // Panggil fungsi login dari hook useAuth
      await login(data.email, data.password);
      toast.success("Login berhasil!");
      router.push("/dashboard");
    } catch (error: any) {
      // Tangani error yang dilempar dari useAuth
      const errorMessage = error.response?.data?.message || "Login gagal";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Masuk ke Sistem
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Sistem Manajemen Stok
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email"
              id="email-input" // Tambahkan ID statis untuk menghindari hydration error
              type="email"
              {...register("email")}
              error={errors.email?.message}
            />
            <Input
              label="Password"
              id="password-input" // Tambahkan ID statis untuk menghindari hydration error
              type="password"
              {...register("password")}
              error={errors.password?.message}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Memproses..." : "Masuk"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
