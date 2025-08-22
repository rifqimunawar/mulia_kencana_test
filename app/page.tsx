import Link from 'next/link'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.linkContainer}>
      <h1>Test PT Mulia Kencana Metalindo</h1>
      <Link href="/articles" className={styles.btn}>
        Articles
      </Link>
      <Link href="/users" className={styles.btn}>
        Users
      </Link>
      <Link href="/api/products" className={styles.btn}>
        Api Products
      </Link>
      <Link href="/form" className={styles.btn}>
        Form
      </Link>
      <Link href="/galery" className={styles.btn}>
        Galery
      </Link>
    </div>
  )
}
