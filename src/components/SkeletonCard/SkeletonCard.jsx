import React from 'react';
import styles from './SkeletonCard.module.css';

const SkeletonCard = () => (
  <div className={styles.card}>
    <div className={styles.image}></div>
    <div className={styles.content}>
      <div className={styles.line} style={{ width: '80%' }}></div>
      <div className={styles.line} style={{ width: '50%' }}></div>
      <div className={styles.line} style={{ width: '60%', marginTop: '1rem' }}></div>
      <div className={styles.button}></div>
    </div>
  </div>
);

export default SkeletonCard;