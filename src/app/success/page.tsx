"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

export default function Success() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className={styles.page}>
      <div className={styles.checkmark}>✅</div>
      <h1 className={styles.heading}>Purchase Successful</h1>
      <p className={styles.subtitle}>
        Enjoy the feeling! Automatically returning home in 5 seconds…
      </p>
      <Link href="/" className={styles.homeButton}>
        ← Back to Home
      </Link>
    </div>
  );
}
