"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/i18n";
import type {
  CreateUserValues,
  UserFormValues,
} from "@/lib/api/user-mutations";
import type { User } from "@/lib/api/users";

type Field = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  minLength?: number;
};

type UserFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // When a user is given the dialog edits it, otherwise it creates a new one.
  user?: User | null;
  onCreate: (values: CreateUserValues) => Promise<void>;
  onUpdate: (values: UserFormValues) => Promise<void>;
};

export function UserFormDialog({
  open,
  onOpenChange,
  user,
  onCreate,
  onUpdate,
}: UserFormDialogProps) {
  const t = useTranslation();
  const f = t.users.form;
  const isEdit = Boolean(user);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Create needs only username, email and password.
  const createFields: Field[] = [
    {
      name: "username",
      label: f.username,
      autoComplete: "off",
      placeholder: f.usernamePlaceholder,
    },
    {
      name: "email",
      label: f.email,
      type: "email",
      autoComplete: "off",
      placeholder: f.emailPlaceholder,
    },
    {
      name: "password",
      label: f.password,
      type: "password",
      autoComplete: "new-password",
      placeholder: f.passwordPlaceholder,
      minLength: 6,
    },
  ];

  const editFields: Field[] = [
    { name: "firstname", label: f.firstname, autoComplete: "given-name" },
    { name: "lastname", label: f.lastname, autoComplete: "family-name" },
    { name: "username", label: f.username, autoComplete: "off" },
    { name: "email", label: f.email, type: "email", autoComplete: "off" },
    { name: "phone", label: f.phone, type: "tel", autoComplete: "off" },
    { name: "city", label: f.city, autoComplete: "off" },
  ];

  const fields = isEdit ? editFields : createFields;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    setPending(true);
    setError("");
    try {
      if (isEdit) {
        await onUpdate({
          firstname: get("firstname"),
          lastname: get("lastname"),
          username: get("username"),
          email: get("email"),
          phone: get("phone"),
          city: get("city"),
        });
      } else {
        await onCreate({
          username: get("username"),
          email: get("email"),
          password: get("password"),
        });
      }
      onOpenChange(false);
    } catch {
      setError(t.users.saveError);
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setError("");
        onOpenChange(next);
      }}
    >
      <DialogContent className={isEdit ? "sm:max-w-lg" : "sm:max-w-md"}>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? t.users.editTitle : t.users.createTitle}
          </DialogTitle>
          <DialogDescription>
            {isEdit ? t.users.editDescription : t.users.createDescription}
          </DialogDescription>
        </DialogHeader>

        {/* key resets the default values when switching between users */}
        <form
          key={user?.id ?? "new"}
          id="user-form"
          onSubmit={handleSubmit}
          className={
            isEdit ? "grid gap-4 sm:grid-cols-2" : "flex flex-col gap-4"
          }
        >
          {fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-2">
              <Label htmlFor={`user-${field.name}`}>{field.label}</Label>
              <Input
                id={`user-${field.name}`}
                name={field.name}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                defaultValue={
                  user ? String(user[field.name as keyof User] ?? "") : ""
                }
                minLength={field.minLength}
                required
              />
              {field.minLength && (
                <p className="text-xs text-muted-foreground">
                  {f.passwordHint}
                </p>
              )}
            </div>
          ))}
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={pending}
          >
            {t.common.cancel}
          </Button>
          <Button type="submit" form="user-form" disabled={pending}>
            {pending
              ? t.common.saving
              : isEdit
                ? t.common.save
                : t.users.create}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
