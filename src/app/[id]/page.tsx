import Link from "next/link";
import { foods } from "@/data/foods";
import BuySection from "@/components/BuySection";
import styles from "./page.module.css";

export function generateStaticParams() {
  return foods.map((food) => ({ id: food.id }));
}

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function Detail({ params }: DetailPageProps) {
  const { id } = await params;
  const food = foods.find((f) => f.id === id);

  if (!food) {
    return (
      <div className={styles.notFound}>
        <p className={styles.notFoundIcon}>🔍</p>
        <h2>Item not found</h2>
        <p className={styles.notFoundText}>
          {"We couldn't find that dish. It might have been removed."}
        </p>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backLink}>
        ← Back
      </Link>

      <div className={styles.imageWrapper}>
        <img src={food.image} alt={food.name} className={styles.image} />
      </div>

      <div className={styles.details}>
        <h1 className={styles.name}>{food.name}</h1>
        <p className={styles.price}>${food.price.toFixed(2)}</p>
      </div>

      <BuySection />
    </div>
  );
}
