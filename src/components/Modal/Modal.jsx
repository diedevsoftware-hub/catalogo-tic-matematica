import React from 'react';
import { X } from 'lucide-react';
import styles from './Modal.module.css';

const Modal = ({ recurso, onClose }) => {
  if (!recurso) return null;

  return (
    // El fondo oscuro
    <div className={styles.backdrop} onClick={onClose}>
      {/* El contenido del modal */}
      <div className={styles.content} onClick={e => e.stopPropagation()}>
        <div className={styles.imageContainer}>
          <img src={recurso.imagen} alt={recurso.nombre} className={styles.image} />
          <button onClick={onClose} className={styles.closeButton}>
            <X size={24} />
          </button>
        </div>
        <div className={styles.details}>
          <h2 className={styles.title}>{recurso.nombre}</h2>
          <div className={styles.tags}>
            <span className={`${styles.tag} ${styles.tagBlue}`}>{recurso.tipo.join(' / ')}</span>
            <span className={`${styles.tag} ${styles.tagGreen}`}>{recurso.nivel.join(' / ')}</span>
            <span className={`${styles.tag} ${styles.tagPurple}`}>{recurso.licencia}</span>
          </div>
          <p className={styles.description}>{recurso.descripcionDetallada}</p>
          <div className={styles.exampleBox}>
            <h3 className={styles.exampleTitle}>💡 Ejemplo de Aplicación en Clase:</h3>
            <p className={styles.exampleText}>{recurso.ejemplo}</p>
          </div>
          <a href={recurso.enlace} target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
            Visitar Recurso →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Modal;