import { foods } from "@/data/foods";
import FoodCard from "@/components/FoodCard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>What would you like to buy?</h1>
      <p className={styles.subtitle}>
        Browse our menu. Press <strong>BUY</strong>. No money spent.
      </p>
      <div className={styles.grid}>
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}
