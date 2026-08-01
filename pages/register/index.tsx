import { useState } from "react";
import styles from "../../styles/Register.module.css";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    password: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);

  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setAlert(null);

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    if (
      form.name.trim() &&
      form.email.trim() &&
      form.password.trim()
    ) {
      setSubmittedData(form);

      setAlert({
        type: "success",
        message: "Registration Successful!",
      });

      setForm({
        name: "",
        email: "",
        password: "",
      });
    } else {
      setAlert({
        type: "error",
        message: "Please complete all fields.",
      });
    }

    setLoading(false);
  };

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        {/* Title */}

        <h1>Registration Form</h1>

        <p className={styles.subtitle}>
          Join us by filling your information
          below.
        </p>

        {/* Alert */}

        {alert && (
          <div
            className={`${styles.alert} ${
              alert.type === "success"
                ? styles.success
                : styles.error
            }`}
          >
            {alert.type === "success" ? (
              <FaCheckCircle />
            ) : (
              <FaExclamationCircle />
            )}

            <span>{alert.message}</span>
          </div>
        )}

        {/* Form */}

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          {/* Name */}

          <div className={styles.formGroup}>
            <label>Full Name</label>

            <div className={styles.inputWrapper}>
              <FaUser className={styles.inputIcon} />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}

          <div className={styles.formGroup}>
            <label>Email Address</label>

            <div className={styles.inputWrapper}>
              <FaEnvelope className={styles.inputIcon} />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Password */}

          <div className={styles.formGroup}>
            <label>Password</label>

            <div className={styles.inputWrapper}>
              <FaLock className={styles.inputIcon} />

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Button */}

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Registering..."
              : "Register"}
          </button>
        </form>

        {/* Submitted Data */}

        {submittedData && (
          <div className={styles.result}>
            <h2>Submitted Data</h2>

            <div className={styles.dataItem}>
              <span>Name</span>

              <strong>
                {submittedData.name}
              </strong>
            </div>

            <div className={styles.dataItem}>
              <span>Email</span>

              <strong>
                {submittedData.email}
              </strong>
            </div>

            <div className={styles.dataItem}>
              <span>Password</span>

              <strong>
                {"•".repeat(
                  submittedData.password.length
                )}
              </strong>
            </div>
          </div>
        )}

        {/* Footer */}

        <footer className={styles.footer}>
          <p>
            Already have an account?

            <a href="#">
              Sign In
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}