/**
 * APP PRINCIPAL
 * 
 * Esta es la aplicación principal que utiliza el sistema de diseño atómico.
 * 
 * Jerarquía del diseño atómico implementada:
 * - Tokens: Valores base (colores, tipografía, espaciado)
 * - Átomos: Componentes más pequeños (botones, inputs, textos)
 * - Moléculas: Combinación de átomos (formularios, cards)
 * - Organismos: Secciones complejas (header, footer, sidebar)
 * - Plantillas: Layouts de páginas
 * - Páginas: Implementación final
 */
//Libreria React
import React from 'react';
// Rutas: cada URL muestra una página distinta
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
//Importamos nuestras paguinas
import { HomePage, ProjectDetailPage } from './design-system';


//Funcion que define el componente
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* Portafolio */}
          <Route path="/" element={<HomePage />} />
          {/* Detalle de un proyecto: documentos, Figma, presentación */}
          <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
          {/* Cualquier otra URL vuelve al inicio */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
