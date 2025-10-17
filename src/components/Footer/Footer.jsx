import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p><strong>Pensamiento Matemático y Computacional</strong></p>
        <p>Docente: Victor Gutiérrez</p>
        <p>Instituto: IESP HVEG</p>
        <p className={styles.copyright}>© 2025 - Todos los derechos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;