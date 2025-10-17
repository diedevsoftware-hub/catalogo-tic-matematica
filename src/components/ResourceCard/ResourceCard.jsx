import React, { useState } from 'react';
import styles from './ResourceCard.module.css'; // Importamos los estilos

const ResourceCard = ({ recurso, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {!imageLoaded && <div className={styles.imagePlaceholder}></div>}
        <img 
          src={recurso.imagen} 
          alt={recurso.nombre}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`${styles.image} ${imageLoaded ? styles.visible : styles.hidden}`}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{recurso.nombre}</h3>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles.tagBlue}`}>{recurso.tipo.join(' / ')}</span>
          <span className={`${styles.tag} ${styles.tagGreen}`}>{recurso.nivel.join(' / ')}</span>
        </div>
        <p className={styles.description}>{recurso.descripcion}</p>
        <button onClick={onClick} className={styles.button}>
          Ver más
        </button>
      </div>
    </div>
  );
};

export default ResourceCard;