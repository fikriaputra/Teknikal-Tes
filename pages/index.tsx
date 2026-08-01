import Link from "next/link";
import styles from "../styles/Users.module.css";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
};

type Props = {
  users: User[];
};

export default function Home({ users }: Props) {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Daftar Pengguna</h1>

      <div className={styles.grid}>
        {users.map((user) => (
          <div key={user.id} className={styles.card}>
            <span className={styles.badge}>#{user.id}</span>

            <h2>{user.name}</h2>

            <p>
              <strong>Username</strong>
              <br />
              {user.username}
            </p>

            <p>
              <strong>Email</strong>
              <br />
              {user.email}
            </p>

            <p>
              <strong>Website</strong>
              <br />
              {user.website}
            </p>

            <Link
              href={`/users/${user.id}`}
              className={styles.button}
            >
              Lihat Detail →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

export async function getStaticProps() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await res.json();

  return {
    props: {
      users,
    },
  };
}