import React, { useState, useEffect } from 'react';

// 1. Importaciones de datos y componentes
import { recursosData } from '../../data/recursos';
import Navbar from '../../components/Navbar/Navbar';
import ResourceCard from '../../components/ResourceCard/ResourceCard';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import Modal from '../../components/Modal/Modal';
import Footer from '../../components/Footer/Footer';
import { Search, GraduationCap, Laptop, Smartphone, Globe } from 'lucide-react';
import styles from './CatalogoPage.module.css';

// Componentes para las secciones específicas para mantener el código limpio
const SeccionInicio = ({ onNavigate }) => (
  <div className={styles.container}>
    <div className={styles.inicioContent}>
      <GraduationCap size={80} className={styles.inicioIcon} />
      <h2 className={styles.inicioTitle}>Bienvenido al Catálogo de Recursos TIC</h2>
      <p className={styles.inicioSubtitle}>
        Este catálogo presenta herramientas digitales que facilitan la enseñanza y el aprendizaje de la matemática, promoviendo el uso de las tecnologías en el aula.
      </p>
      <button onClick={() => onNavigate('catalogo')} className={styles.inicioButton}>
        Explorar Catálogo →
      </button>
      <div className={styles.featuresGrid}>
        <div className={styles.featureCard}><Laptop size={48} /><h3 className={styles.featureTitle}>Software Educativo</h3><p>Herramientas especializadas</p></div>
        <div className={styles.featureCard}><Smartphone size={48} /><h3 className={styles.featureTitle}>Apps Móviles</h3><p>Aprende desde tu dispositivo</p></div>
        <div className={styles.featureCard}><Globe size={48} /><h3 className={styles.featureTitle}>Plataformas Web</h3><p>Acceso desde el navegador</p></div>
      </div>
    </div>
  </div>
);

const SeccionAcercaDe = () => (
  <div className={styles.container}>
    <div className={styles.acercaContent}>
      <h2 className={styles.acercaTitle}>Acerca de Nuestro Proyecto</h2>
      
      <p className={styles.acercaText}>
        Este catálogo es una iniciativa académica desarrollada en el curso de <strong>Electivo IV</strong>. Nuestro objetivo es crear una guía centralizada y fácil de usar para que docentes y estudiantes puedan descubrir y aprovechar las mejores herramientas tecnológicas que potencian la enseñanza y el aprendizaje de la matemática.
      </p>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <h3 className={styles.infoTitle}>Equipo Desarrollador</h3>
          <ul className={styles.memberList}>
            <li>Cachay Mori, Maricielo Antonela</li>
            <li>García Chilón Anderson Dietrich</li>
            <li>Huaman Marcelo Wilson Oswaldo</li>
            <li>Idrogo Mayta Billy Brayan</li>
          </ul>
        </div>
        
        <div className={styles.infoCard}>
          <h3 className={styles.infoTitle}>Contexto Académico</h3>
          <p><strong>Curso:</strong> Electivo IV</p>
          <p><strong>Docente:</strong> Victor Hugo Gutiérrez Sánchez</p>
          <p><strong>Instituto:</strong> IESP HVEG</p>
          <p><strong>Año:</strong> 2025</p>
        </div>
      </div>

      <div className={styles.techBox}>
        <h3 className={styles.techTitle}>Tecnologías Utilizadas</h3>
        <ul className={styles.techList}>
          <li><strong>React + Vite:</strong> Para una interfaz moderna y desarrollo ágil.</li>
          <li><strong>CSS Modules:</strong> Estilos organizados y sin conflictos (¡puro CSS!).</li>
          <li><strong>Lucide React:</strong> Iconografía limpia y consistente.</li>
          <li><strong>Optimización:</strong> Técnicas de Lazy Loading y Skeleton Loaders.</li>
        </ul>
      </div>
    </div>
  </div>
);


// Componente principal de la página
export default function CatalogoPage() {
  // --- ESTADOS ---
  const [loading, setLoading] = useState(true);
  const [recursos, setRecursos] = useState([]);
  const [filteredRecursos, setFilteredRecursos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [tipoFilter, setTipoFilter] = useState('Todos');
  const [nivelFilter, setNivelFilter] = useState('Todos');
  const [selectedRecurso, setSelectedRecurso] = useState(null);
  const [currentSection, setCurrentSection] = useState('inicio');

  // --- EFECTOS ---
  // Carga inicial de datos (simulada)
  useEffect(() => {
    setTimeout(() => {
      setRecursos(recursosData);
      setFilteredRecursos(recursosData);
      setLoading(false);
    }, 1500); // Simulamos 1.5 segundos de carga
  }, []);

  // Filtrado de recursos cada vez que cambia un filtro o la búsqueda
  useEffect(() => {
    let filtered = recursos;

    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.nombre.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (tipoFilter !== 'Todos') {
      filtered = filtered.filter(r => r.tipo.includes(tipoFilter));
    }
    if (nivelFilter !== 'Todos') {
      filtered = filtered.filter(r => r.nivel.includes(nivelFilter));
    }

    setFilteredRecursos(filtered);
  }, [searchTerm, tipoFilter, nivelFilter, recursos]);

  // --- LÓGICA AUXILIAR ---
  const tipos = ['Todos', ...new Set(recursosData.flatMap(r => r.tipo))];
  const niveles = ['Todos', ...new Set(recursosData.flatMap(r => r.nivel))];

  // --- RENDERIZADO ---
  return (
    <div className={styles.page}>
      <Navbar onNavigate={setCurrentSection} currentSection={currentSection} />

      <main>
        {currentSection === 'inicio' && <SeccionInicio onNavigate={setCurrentSection} />}
        
        {currentSection === 'catalogo' && (
          <div className={styles.container}>
            <h2 className={styles.pageTitle}>Catálogo de Recursos TIC</h2>

            {/* Búsqueda y Filtros */}
            <div className={styles.filtersContainer}>
              <div className={styles.searchWrapper}>
                <Search className={styles.searchIcon} size={20} />
                <input
                  type="text"
                  placeholder="Buscar recursos por nombre..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.searchInput}
                />
              </div>

              <div className={styles.filterGroup}>
                <p className={styles.filterLabel}>Tipo de Recurso:</p>
                <div className={styles.pillsContainer}>
                  {tipos.map(tipo => (
                    <button
                      key={tipo}
                      onClick={() => setTipoFilter(tipo)}
                      className={`${styles.pill} ${tipoFilter === tipo ? styles.activeBlue : ''}`}
                    >
                      {tipo}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <p className={styles.filterLabel}>Nivel Educativo:</p>
                <div className={styles.pillsContainer}>
                  {niveles.map(nivel => (
                    <button
                      key={nivel}
                      onClick={() => setNivelFilter(nivel)}
                      className={`${styles.pill} ${nivelFilter === nivel ? styles.activeGreen : ''}`}
                    >
                      {nivel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid de Recursos */}
            <div className={styles.grid}>
              {loading 
                ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
                : filteredRecursos.map(recurso => (
                    <ResourceCard 
                      key={recurso.id} 
                      recurso={recurso}
                      onClick={() => setSelectedRecurso(recurso)}
                    />
                  ))
              }
            </div>
            
            {!loading && filteredRecursos.length === 0 && (
              <div className={styles.noResults}>
                <p>No se encontraron recursos con los filtros seleccionados.</p>
              </div>
            )}
          </div>
        )}
        
        {currentSection === 'acerca' && <SeccionAcercaDe />}
      </main>
      
      <Footer />

      <Modal recurso={selectedRecurso} onClose={() => setSelectedRecurso(null)} />
    </div>
  );
}