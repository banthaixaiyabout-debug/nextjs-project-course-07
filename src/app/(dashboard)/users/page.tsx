"use client";

import { useEffect, useState } from "react";
import type { Column, ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "@/i18n";
import {
  createUser,
  deleteUser,
  updateUser,
  type CreateUserValues,
  type UserFormValues,
} from "@/lib/api/user-mutations";
import { getUsers, type User } from "@/lib/api/users";
import { DeleteUserDialog } from "./delete-user-dialog";
import { UserFormDialog } from "./user-form-dialog";

function SortableHeader({
  column,
  title,
}: {
  column: Column<User>;
  title: string;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {title}
      <ArrowUpDown className="size-3.5" />
    </Button>
  );
}

// The page title ("Users") is set in ./layout.tsx, because a "use client"
// page cannot export metadata.
export default function UsersPage() {
  const t = useTranslation();
  const c = t.users.columns;

  // Start with an empty table. Create / edit / delete update this list right away.
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  // Users waiting for the delete confirmation (one row, or all ticked rows).
  const [deletingUsers, setDeletingUsers] = useState<User[]>([]);
  // Rows ticked in the table.
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  // Load the users once, when the page opens in the browser.
  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  console.log("User data:====>", users);

  function openCreate() {
    setEditingUser(null);
    setFormOpen(true);
  }

  function openEdit(user: User) {
    setEditingUser(user);
    setFormOpen(true);
  }

  async function handleCreate(values: CreateUserValues) {
    const nextId = Math.max(0, ...users.map((u) => u.id)) + 1;
    const created = await createUser(values, nextId);
    setUsers((prev) => [...prev, created]);
  }

  async function handleUpdate(values: UserFormValues) {
    if (!editingUser) return;
    const updated = await updateUser(editingUser.id, values);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  }

  // New users have no name, phone or city yet: show a dash instead.
  const orDash = (value: unknown) =>
    value ? String(value) : <span className="text-muted-foreground">—</span>;

  async function handleDelete(usersToDelete: User[]) {
    await Promise.all(usersToDelete.map((user) => deleteUser(user.id)));
    const ids = new Set(usersToDelete.map((user) => user.id));
    setUsers((prev) => prev.filter((u) => !ids.has(u.id)));
  }

  // The bulk delete button shows only when more than 2 rows are ticked.
  const showBulkDelete = selectedUsers.length > 2;

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "id",
      // header: ({ column }) => <SortableHeader column={column} title={t.users.columns.id} />,
      header: "ID",
    },
    {
      accessorKey: "name",
      header: ({ column }) => <SortableHeader column={column} title={c.name} />,
      cell: ({ row }) => (
        <span className="font-medium">{orDash(row.getValue("name"))}</span>
      ),
    },
    { accessorKey: "username", header: c.username },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <SortableHeader column={column} title={c.email} />
      ),
    },
    {
      accessorKey: "phone",
      header: c.phone,
      // cell: ({ row }) => orDash(row.getValue("phone")),
    },
    {
      accessorKey: "city",
      header: ({ column }) => <SortableHeader column={column} title={c.city} />,
      cell: ({ row }) => orDash(row.getValue("city")),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">{c.actions}</span>,
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon-sm">
                  <span className="sr-only">{t.users.openMenu}</span>
                  <MoreHorizontal />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-36">
              <DropdownMenuItem onClick={() => openEdit(row.original)}>
                <Pencil />
                {t.common.edit}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setDeletingUsers([row.original])}
              >
                <Trash2 />
                {t.common.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader page="users" />

      {loadError ? (
        <p className="rounded-xl border border-dashed p-12 text-center text-sm text-destructive">
          {t.users.loadError}
        </p>
      ) : (
        <DataTable
          columns={columns}
          data={users}
          loading={loading}
          selectable
          getRowId={(user) => String(user.id)}
          onSelectionChange={setSelectedUsers}
          searchPlaceholder="ຄົ້ນຫາດ້ວຍຊື່...."
          toolbar={
            <div className="flex gap-2">
              {showBulkDelete && (
                <Button
                  variant="destructive"
                  onClick={() => setDeletingUsers(selectedUsers)}
                >
                  <Trash2 />
                  {t.users.deleteSelected(selectedUsers.length)}
                </Button>
              )}
              <Button onClick={openCreate}>
                <Plus />
                {t.users.create}
              </Button>
            </div>
          }
        />
      )}

      <UserFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        user={editingUser}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <DeleteUserDialog
        users={deletingUsers}
        onOpenChange={(open) => !open && setDeletingUsers([])}
        onConfirm={handleDelete}
      />

    </>
  );
}
