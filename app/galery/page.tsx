'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import styles from '../../styles/Galery.module.css'
import Link from 'next/link'
import { FcLeft } from 'react-icons/fc'

const images = [
  'https://picsum.photos/id/1011/600/400',
  'https://picsum.photos/id/1015/600/400',
  'https://picsum.photos/id/1016/600/400',
  'https://picsum.photos/id/1021/600/400',
  'https://picsum.photos/id/1025/600/400',
  'https://picsum.photos/id/1035/600/400',
  'https://picsum.photos/id/1022/600/400',
  'https://picsum.photos/id/1026/600/400',
  'https://picsum.photos/id/1036/600/400',
]

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const openImage = (url: string) => setSelectedImage(url)
  const closeImage = () => setSelectedImage(null)

  return (
    <div className={styles.galleryContainer}>
      <div className={styles.header}>
        <Link href="/" className="btn-warning">
          <FcLeft className={styles.icon} />
        </Link>
        <h1>Galeri Gambar</h1>
      </div>

      <div className={styles.grid}>
        {images.map((url, index) => (
          <div
            key={index}
            className={styles.imageWrapper}
            onClick={() => openImage(url)}
          >
            <Image
              src={url}
              alt={`Gambar ${index + 1}`}
              fill
              style={{ objectFit: 'cover', cursor: 'pointer' }}
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={index < 2}
            />
          </div>
        ))}
      </div>

      {/* Popup */}
      {selectedImage && (
        <div className={styles.overlay} onClick={closeImage}>
          <div className={styles.popup}>
            <Image
              src={selectedImage}
              alt="Popup Gambar"
              width={800}
              height={500}
              style={{ objectFit: 'contain' }}
            />
            <button onClick={closeImage} className={styles.closeButton}>
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage
