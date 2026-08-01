import Link from "next/link";
import styles from "../../styles/UserDetail.module.css";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
};

type Props = {
  user: User;
};

export default function UserDetail({ user }: Props) {
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>User #{user.id}</span>

          <h1>{user.name}</h1>

          <p className={styles.subtitle}>
            Detail informasi pengguna
          </p>
        </div>

        {/* Information */}

        <div className={styles.info}>
          <div className={styles.item}>
            <div className={styles.label}>
              <FaUser className={styles.icon} />
              Username
            </div>

            <div className={styles.value}>{user.username}</div>
          </div>

          <div className={styles.item}>
            <div className={styles.label}>
              <FaEnvelope className={styles.icon} />
              Email
            </div>

            <div className={styles.value}>{user.email}</div>
          </div>

          <div className={styles.item}>
            <div className={styles.label}>
              <FaPhone className={styles.icon} />
              Phone
            </div>

            <div className={styles.value}>{user.phone}</div>
          </div>

          <div className={styles.item}>
            <div className={styles.label}>
              <FaGlobe className={styles.icon} />
              Website
            </div>

            <div className={styles.value}>{user.website}</div>
          </div>

          <div className={styles.item}>
            <div className={styles.label}>
              <FaBuilding className={styles.icon} />
              Company
            </div>

            <div className={styles.value}>{user.company.name}</div>
          </div>

          <div className={styles.item}>
            <div className={styles.label}>
              <FaMapMarkerAlt className={styles.icon} />
              Address
            </div>

            <div className={styles.value}>
              {user.address.street}, {user.address.suite},{" "}
              {user.address.city}, {user.address.zipcode}
            </div>
          </div>
        </div>

        <Link href="/" className={styles.button}>
          ← Back to Users
        </Link>
      </div>
    </main>
  );
}

export async function getServerSideProps(context: any) {
  const { id } = context.params;

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  const user = await res.json();

  return {
    props: {
      user,
    },
  };
}