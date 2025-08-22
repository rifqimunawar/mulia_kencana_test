import React from 'react'
import styles from '../../styles/Users.module.css'
import Link from 'next/link'
import { FcLeft } from 'react-icons/fc'

type User = {
  id: number
  name: string
  username: string
  email: string
}

const UsersPage = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
  })
  const users: User[] = await res.json()

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/" className="btn-warning">
          <FcLeft className={styles.icon} />
        </Link>
        <h1>Data Users</h1>
      </div>
      <div className={styles.grid}>
        {users.slice(0, 50).map((item) => (
          <div key={item.id} className={styles.card}>
            <h2>
              <Link href={`/users/${item.id}`}>{item.name}</Link>
            </h2>
            <p>
              <strong>Username:</strong> @{item.username}
            </p>
            <p>
              <strong>Email:</strong> {item.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UsersPage
