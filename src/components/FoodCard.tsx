import Link from "next/link";
import type { Food } from "@/data/foods";
import styles from "./FoodCard.module.css";

interface FoodCardProps {
  food: Food;
}

export default function FoodCard({ food }: FoodCardProps) {
  return (
    <Link href={`/${food.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={food.image}
          alt={food.name}
          className={styles.image}
          loading="lazy"
        />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{food.name}</h3>
        <p className={styles.price}>${food.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
