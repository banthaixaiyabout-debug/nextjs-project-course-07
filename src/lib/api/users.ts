const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://fakestoreapi.com";

// One user exactly as the API / database returns it.
export type ApiUser = {
  id: number;
  email: string;
  username: string;
  password: string;
  name: {
    firstname: string;
    lastname: string;
  };
  phone: string;
  address: {
    geolocation: {
      lat: string; // e.g. "50.3467" (a string, not a number)
      long: string; // e.g. "-20.1310"
    };
    city: string;
    street: string;
    number: number;
    zipcode: string;
  };
  __v: number; // version key added by MongoDB/Mongoose
};

// Only the fields the UI needs (the password is dropped).
export type User = {
  id: number;
  firstname: string;
  lastname: string;
  name: string; // "Firstname Lastname", used for display, sorting and search
  username: string;
  email: string;
  phone: string;
  city: string;
};

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const toUser = (user: Omit<ApiUser, "password">): User => {
  const firstname = capitalize(user.name.firstname);
  const lastname = capitalize(user.name.lastname);
  return {
    id: user.id,
    firstname,
    lastname,
    name: `${firstname} ${lastname}`,
    username: user.username,
    email: user.email,
    phone: user.phone,
    city: capitalize(user.address.city),
  };
};

// Called from the browser by the Users page.
export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`);

  const data: ApiUser[] = await res.json();

  return data.map(toUser);
}
