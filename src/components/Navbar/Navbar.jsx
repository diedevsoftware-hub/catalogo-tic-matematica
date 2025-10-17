import React, { useState } from 'react';
import { Menu, BookOpen, X } from 'lucide-react'; 
import styles from './Navbar.module.css';

const Navbar = ({ onNavigate, currentSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (section) => {
    onNavigate(section);
    setMenuOpen(false); // Cierra el menú al seleccionar una opción
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <BookOpen size={32} />
          <div>
            <h1 className={styles.title}>IESP HVEG</h1>
            <p className={styles.subtitle}>Catálogo de Recursos TIC - Matemática</p>
          </div>
        </div>
        
        {/* Menú para PC */}
        <div className={styles.desktopMenu}>
          <button onClick={() => handleNavigation('inicio')} className={`${styles.navLink} ${currentSection === 'inicio' ? styles.active : ''}`}>Inicio</button>
          <button onClick={() => handleNavigation('catalogo')} className={`${styles.navLink} ${currentSection === 'catalogo' ? styles.active : ''}`}>Catálogo</button>
          <button onClick={() => handleNavigation('acerca')} className={`${styles.navLink} ${currentSection === 'acerca' ? styles.active : ''}`}>Acerca de</button>
        </div>

        {/* Botón para menú móvil */}
        <button className={styles.mobileMenuButton} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menú desplegable para móvil */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <button onClick={() => handleNavigation('inicio')} className={styles.navLink}>Inicio</button>
          <button onClick={() => handleNavigation('catalogo')} className={styles.navLink}>Catálogo</button>
          <button onClick={() => handleNavigation('acerca')} className={styles.navLink}>Acerca de</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;