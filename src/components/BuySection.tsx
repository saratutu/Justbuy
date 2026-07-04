"use client";

import { useRouter } from "next/navigation";
import styles from "./BuySection.module.css";

export default function BuySection() {
  const router = useRouter();

  const handleBuy = () => {
    router.push("/success");
  };

  return (
    <button className={styles.buyButton} onClick={handleBuy}>
      BUY
    </button>
  );
}
