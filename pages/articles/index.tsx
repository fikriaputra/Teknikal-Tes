import { useState } from "react";
import styles from "../../styles/Home.module.css";

type Post = {
  id: number;
  title: string;
  body: string;
};

type Props = {
  posts: Post[];
};

const POSTS_PER_PAGE = 12;

export default function Home({ posts }: Props) {
  const [currentPage, setCurrentPage] = useState(1);

  // Jumlah halaman
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  // Index data yang akan ditampilkan
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const currentPosts = posts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  // Fungsi untuk berpindah halaman
  const changePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;

    setCurrentPage(page);

    // Scroll ke bagian atas halaman dengan animasi halus
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Daftar Artikel</h1>

      {/* Grid Artikel */}
      <div className={styles.grid}>
        {currentPosts.map((post) => (
          <div key={post.id} className={styles.card}>
            <span className={styles.badge}>#{post.id}</span>

            <h2>{post.title}</h2>

            <p>{post.body}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className={styles.pagination}>
        <button
          className={styles.pageButton}
          disabled={currentPage === 1}
          onClick={() => changePage(currentPage - 1)}
        >
          ← Previous
        </button>

        <div className={styles.pageNumbers}>
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                className={`${styles.pageNumber} ${
                  currentPage === page ? styles.active : ""
                }`}
                onClick={() => changePage(page)}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          className={styles.pageButton}
          disabled={currentPage === totalPages}
          onClick={() => changePage(currentPage + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts: Post[] = await res.json();

  return {
    props: {
      posts,
    },
  };
}