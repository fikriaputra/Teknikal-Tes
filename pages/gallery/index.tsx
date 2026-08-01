import Image from "next/image";
import styles from "../../styles/Gallery.module.css";

type GalleryImage = {
  id: number;
  title: string;
  category: string;
  location: string;
  description: string;
  url: string;
};

const images: GalleryImage[] = [
  {
    id: 1,
    title: "Mountain Lake",
    category: "Nature",
    location: "Yosemite National Park",
    description:
      "Experience the peaceful atmosphere of Yosemite's crystal-clear lake surrounded by majestic mountain landscapes.",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
  },
  {
    id: 2,
    title: "Forest Path",
    category: "Nature",
    location: "Black Forest",
    description:
      "A beautiful woodland trail offering fresh air, towering trees, and a relaxing natural environment.",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
  },
  {
    id: 3,
    title: "Ocean Sunset",
    category: "Sea",
    location: "Maldives",
    description:
      "Golden sunlight reflects across the ocean, creating a breathtaking tropical sunset view.",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
  },
  {
    id: 4,
    title: "Modern City",
    category: "City",
    location: "Chicago",
    description:
      "A vibrant skyline showcasing modern architecture and the dynamic lifestyle of an urban city.",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200",
  },
  {
    id: 5,
    title: "Snow Mountain",
    category: "Adventure",
    location: "Swiss Alps",
    description:
      "Snow-covered mountain peaks provide an unforgettable destination for adventure and exploration.",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
  },
  {
    id: 6,
    title: "Coffee Time",
    category: "Lifestyle",
    location: "Coffee Shop",
    description:
      "Enjoy a cozy coffee break in a warm atmosphere designed for relaxation and meaningful conversations.",
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200",
  },
  {
    id: 7,
    title: "Workspace",
    category: "Technology",
    location: "Creative Office",
    description:
      "A clean and modern workspace designed to encourage creativity, collaboration, and productivity.",
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
  },
  {
    id: 8,
    title: "Night Sky",
    category: "Space",
    location: "Northern Lights",
    description:
      "Witness the beauty of the night sky illuminated by the mesmerizing colors of the Aurora Borealis.",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
  },
];

export default function Gallery() {
  return (
    <main className={styles.container}>
      {/* ================= Header ================= */}

      <section className={styles.header}>

        <h1>Image Gallery</h1>

        <div className={styles.divider}></div>

        <p>
          A collection of optimized images rendered
          using <strong>Next.js Image Component</strong>.
        </p>

        <span className={styles.totalImage}>
          Showing {images.length} Optimized Images
        </span>
      </section>

      {/* ================= Gallery ================= */}

      <section className={styles.grid}>
        {images.map((image, index) => (
          <article
            key={image.id}
            className={styles.card}
            style={{
              animationDelay: `${index * 0.08}s`,
            }}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={image.url}
                alt={image.title}
                fill
                priority={image.id <= 4}
                sizes="
                  (max-width:768px) 100vw,
                  (max-width:1024px) 50vw,
                  25vw
                "
                className={styles.image}
              />

              {/* Overlay */}

              <div className={styles.overlay}>
                <h3>{image.title}</h3>
                <p>{image.location}</p>
            </div>

              {/* Number */}

              <span className={styles.imageNumber}>
                #{String(image.id).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.content}>
              <span className={styles.category}>
                {image.category}
              </span>

              <h2>{image.title}</h2>

              <p>{image.description}</p>
            </div>
          </article>
        ))}
      </section>
      
    </main>
  );
}