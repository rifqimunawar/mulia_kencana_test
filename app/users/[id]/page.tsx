import Link from 'next/link'
import React from 'react'
import { FcLeft } from 'react-icons/fc'
import styles from '../../../styles/Users.module.css'

type Props = {
  params: {
    id: string
  }
}

const UserDetailPage = async ({ params }: Props) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${params.id}`,
    {
      cache: 'no-store',
    }
  )

  if (!res.ok) {
    return <div>Pengguna tidak ditemukan.</div>
  }

  const user = await res.json()

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      <div className={styles.header}>
        <Link href="/users" className="btn-warning">
          <FcLeft className={styles.icon} />
        </Link>
        <h1>Detail Data User</h1>
      </div>
      <p>
        <strong>Nama:</strong> {user.name}
      </p>
      <p>
        <strong>Username:</strong> @{user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Telepon:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>

      <h3>Alamat</h3>
      <p>
        {user.address.street}, {user.address.suite}
      </p>
      <p>
        {user.address.city}, {user.address.zipcode}
      </p>

      <h3>Perusahaan</h3>
      <p>
        <strong>Nama:</strong> {user.company.name}
      </p>
      <p>
        <strong>Catch Phrase:</strong> {user.company.catchPhrase}
      </p>
    </div>
  )
}

export default UserDetailPage
