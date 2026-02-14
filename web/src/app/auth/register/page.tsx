"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

function RegisterForm() {
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") || "client";

  const [role, setRole] = useState<"client" | "expert">(
    defaultRole === "expert" ? "expert" : "client"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: Integrate with NextAuth registration
    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-md">
      <h1 className="text-2xl font-bold text-center mb-6">הרשמה</h1>

      {/* Role Toggle */}
      <div className="flex rounded-xl bg-background border border-border mb-6 p-1">
        <button
          type="button"
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            role === "client"
              ? "bg-primary text-white"
              : "text-muted hover:text-foreground"
          }`}
          onClick={() => setRole("client")}
        >
          אני לקוח
        </button>
        <button
          type="button"
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            role === "expert"
              ? "bg-primary text-white"
              : "text-muted hover:text-foreground"
          }`}
          onClick={() => setRole("expert")}
        >
          אני מומחה
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="שם מלא"
          type="text"
          placeholder="ישראל ישראלי"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label="אימייל"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          dir="ltr"
        />
        <Input
          label="סיסמה"
          type="password"
          placeholder="לפחות 8 תווים"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          dir="ltr"
        />
        <Button type="submit" className="w-full" isLoading={isLoading}>
          {role === "expert" ? "הירשם כמומחה" : "הירשם"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted mt-4">
        יש לך חשבון?{" "}
        <Link href="/auth/login" className="text-primary hover:underline">
          התחבר
        </Link>
      </p>
    </Card>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Suspense fallback={<div>טוען...</div>}>
          <RegisterForm />
        </Suspense>
      </main>
    </div>
  );
}
