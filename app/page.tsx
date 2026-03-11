"use client";

import styles from "./page.module.css";

import Gallery from "./gallery";
import { useEffect, useState } from "react";
import { User } from "./types/user";

export default function Home() {
  // data from https://jsonplaceholder.typicode.com/users
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const USERS_URL = "https://jsonplaceholder.typicode.com/users";
  const IMAGES_URL = "https://picsum.photos/v2/list?page=2&limit=10";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, imagesRes] = await Promise.all([
          fetch(USERS_URL),
          fetch(IMAGES_URL),
        ]);

        if (!usersRes.ok || !imagesRes.ok) {
          throw new Error("One or both fetch requests failed");
        }

        const users = await usersRes.json();
        const images = await imagesRes.json();

        const usersWithImages = users.map((user: User, index: number) => ({
          ...user,
          image: images[index] ?? null,
        }));

        setUsers(usersWithImages);
      } catch (err) {
        console.error(err);
        setError("Failed to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <main className={styles.main}>
      <Gallery users={users} />
    </main>
  );
}
