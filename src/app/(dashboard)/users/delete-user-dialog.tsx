"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useTranslation } from "@/i18n";
import type { User } from "@/lib/api/users";

type DeleteUserDialogProps = {
  // The dialog is open while this list is not empty.
  users: User[];
  onOpenChange: (open: boolean) => void;
  onConfirm: (users: User[]) => Promise<void>;
};

export function DeleteUserDialog({
  users,
  onOpenChange,
  onConfirm,
}: DeleteUserDialogProps) {
  const t = useTranslation();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleConfirm() {
    if (users.length === 0) return;
    setPending(true);
    setError("");
    try {
      await onConfirm(users);
      onOpenChange(false);
    } catch {
      setError(t.users.deleteError);
    } finally {
      setPending(false);
    }
  }

  return (
    <AlertDialog
      open={users.length > 0}
      onOpenChange={(next) => {
        if (!next) setError("");
        onOpenChange(next);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {users.length > 1
              ? t.users.deleteManyTitle(users.length)
              : t.users.deleteTitle}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {t.users.deleteDescription}{" "}
            <span className="font-medium text-foreground">
              {users
                .map((user) => user.name || user.username)
                .join(", ")}
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>
            {t.common.cancel}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleConfirm}
            disabled={pending}
          >
            {pending ? t.common.deleting : t.common.delete}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
