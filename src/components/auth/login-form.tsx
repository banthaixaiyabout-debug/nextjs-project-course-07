"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/i18n";

export function LoginForm() {
  const router = useRouter();
  const t = useTranslation();
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // NEXT_PUBLIC_API_BASE_URL = https://fakestoreapi.com   => .env
    console.log("username & password ========>:", username, password);
    // ກວດສອບຫ້ານໃຫ້ຄ່າ username & password ຫວ່າງເປົ່າ,​ ລະຫັດຜ່ານຕ້ອງມີຄວາມຍາວກວ່າ 6 ໂຕອັກສອນ, ຖ້າບໍ່ຜ່ານໃຫ້ສະແດງ error message ແລະ ຢດບໍ່ຕ້ອງເຮັດຕໍ່ໄປ.

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    // Success sends JSON ({ token }), error sends plain text
    const data = response.ok ? await response.json() : await response.text();
    console.log("My token ========>:", data);
    console.log("My token ========>:", data.token);

    if (!response.ok) return setErrorMessage("Username or password incorrect!");

    // ຖ້າສໍາເລັດ ເກັບເອົາ token ໄວ້ໃນ localStorage ແລ້ວເຮັດ redirect ໄປໜ້າ /dashboard
    localStorage.setItem("token", data.token);
    router.push("/dashboard");
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">{t.login.title}</CardTitle>
        <CardDescription>{t.login.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="username">{t.login.username}</Label>
            <Input
              id="username"
              name="username"
              placeholder={t.login.usernamePlaceholder}
              autoComplete="username"
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">{t.login.password}</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder={t.login.passwordPlaceholder}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          <Button type="submit" className="w-full">
            {t.login.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
