import React from 'react'
import styles from '../../styles/Articles.module.css'
import { FcLeft } from 'react-icons/fc'
import Link from 'next/link'

type Article = {
  userId: number
  id: number
  title: string
  body: string
}

const ArticlesPage = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'force-cache',
  })
  const articles: Article[] = await res.json()

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/" className="btn-warning">
          <FcLeft className={styles.icon} />
        </Link>
        <h1>Daftar Artikel</h1>
      </div>
      <div className={styles.grid}>
        {articles.slice(0, 50).map((article) => (
          <div key={article.id} className={styles.card}>
            <h2>{article.title}</h2>
            <p>{article.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ArticlesPage
