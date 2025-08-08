
import styles from "./page.module.css"
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main>

        <div className={styles.container}>
            <div className={styles.assign}>
          
              <Link href="/assign1">Assign1</Link>

            </div>

            <div>
            
              <Link href="/assign2">Assign2</Link>

            </div>

        </div>
      </main>
    
    </div>
  );
}
