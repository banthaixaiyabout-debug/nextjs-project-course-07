// Create / update / delete users from the browser.
// Note: Fake Store API only pretends to save changes. It answers with
// success, but the data on the server stays the same, so the table keeps
// the changes in local state (they reset when the page is reloaded).

import type { User } from "@/lib/api/users";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://fakestoreapi.com";

// Creating a user only needs these fields (POST /users).
export type CreateUserValues = {
  username: string;
  email: string;
  password: string;
};

// Editing changes the profile details (PUT /users/:id).
export type UserFormValues = {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  phone: string;
  city: string;
};

const toBody = (values: UserFormValues) =>
  JSON.stringify({
    username: values.username,
    email: values.email,
    name: { firstname: values.firstname, lastname: values.lastname },
    phone: values.phone,
    address: { city: values.city },
  });

const toUser = (id: number, values: UserFormValues): User => ({
  id,
  firstname: values.firstname,
  lastname: values.lastname,
  name: `${values.firstname} ${values.lastname}`.trim(),
  username: values.username,
  email: values.email,
  phone: values.phone,
  city: values.city,
});

async function request(path: string, init: RequestInit) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res;
}

// `nextId` is chosen by the caller: the API always returns the same fake id.
export async function createUser(values: CreateUserValues, nextId: number) {
  await request("/users", {
    method: "POST",
    body: JSON.stringify({ id: 0, ...values }),
  });
  // The new user has no name, phone or city yet.
  return toUser(nextId, {
    firstname: "",
    lastname: "",
    username: values.username,
    email: values.email,
    phone: "",
    city: "",
  });
}

export async function updateUser(id: number, values: UserFormValues) {
  await request(`/users/${id}`, { method: "PUT", body: toBody(values) });
  return toUser(id, values);
}

export async function deleteUser(id: number) {
  await request(`/users/${id}`, { method: "DELETE" });
}
