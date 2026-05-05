"use client";

import { useAuth } from "@/modules/auth/hooks/useAuth";

export default function DashboardPage() {
  const { user, loading, error } = useAuth();

  console.log(user);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Hello, {user?.name}</p>
    </div>
  );
}