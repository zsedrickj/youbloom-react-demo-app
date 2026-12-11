// Case-insensitive match on name, username, email or company name.
export default function filterUsers(users, query) {
  const q = query.trim().toLowerCase();
  if (!q) return users;
  return users.filter((u) =>
    [u.name, u.username, u.email, u.company?.name].some((field) => field?.toLowerCase().includes(q))
  );
}
