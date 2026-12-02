/**
 * PÁGINA - HOME PAGE
 * 
 * La página HomePage es la implementación final que utiliza organismos, moléculas y átomos.
 * Representa la página principal del portafolio.
 * 
 * Jerarquía del diseño atómico:
 * - Tokens: Valores base (colores, tipografía, espaciado)
 * - Átomos: Componentes más pequeños (botones, inputs, textos)
 * - Moléculas: Combinación de átomos (formularios, cards)
 * - Organismos: Secciones complejas (header, footer, sidebar)
 * - Plantillas: Layouts de páginas
 * - Páginas: Implementación final ← ESTE COMPONENTE
 */

import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { colors, spacing } from '../../tokens';
import { Text, Button, Stack } from '../../atoms';
import { Card, TechnologyCard, ProjectTechnologies } from '../../molecules';
import { Header, Footer, Hero } from '../../organisms';
import { useScrollSpy, useScrollTo } from '../../hooks';
import { socialLinks, contactInfo } from '../../../data/contact';

// Props del componente HomePage
export interface HomePageProps {
  /** Datos del usuario */
  userData?: {
    name: string;
    title: string;
    description: string;
    avatar?: string;
  };
  /** Proyectos destacados */
  featuredProjects?: Array<{
    id: string;
    title: string;
    description: string;
    image?: string;
    technologies: string[];
    link?: string;
    /** Página interna del proyecto (ej. '/proyectos/devsu'). Si existe, se usa en lugar de link */
    route?: string;
    /** Texto del botón (por defecto "Ver Proyecto") */
    cta?: string;
  }>;
  /** Tecnologías que usa */
  technologies?: Array<{
    name: string;
    icon?: string;
    category: string;
  }>;
  /** Clases CSS adicionales */
  className?: string;
}

// SOLO UN COMPONENTE STYLED: el contenedor principal de la página
const PageContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background.primary};
  color: ${colors.text.primary};
`;

// Componente styled para secciones con grid responsive
const SectionContainer = styled.section<{ backgroundColor: string }>`
  padding: ${spacing[24]} ${spacing[6]};
  background-color: ${({ backgroundColor }) => backgroundColor};
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${colors.border.primary}, transparent);
  }
  
  @media (max-width: 768px) {
    padding: ${spacing[20]} ${spacing[4]};
  }
`;

// Componente styled para grid de proyectos
const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: ${spacing[8]};
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${spacing[6]};
  }
`;

// Componente styled para grid de tecnologías
const TechnologiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${spacing[6]};
  max-width: 1000px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: ${spacing[4]};
  }
`;

// Componente HomePage

export const HomePage: React.FC<HomePageProps> = ({
  userData = {
    name: "Josué Peralta",
    title: "Desarrollador Frontend",
    description: "Creando experiencias digitales únicas y soluciones innovadoras. Especializado en React, Node.js y tecnologías modernas del desarrollo web.",
    avatar: "/images/avatar.jpeg" 
  },
  featuredProjects = [
    {
      id: "devsu",
      title: "Ayudar sin suplantar · Devsu",
      description: "Design challenge para Devsu: una Red de apoyo para que las familias ayuden a los asegurados mayores sin usar su clave. Investigación, sistema de diseño y prototipo.",
      technologies: ["Figma", "UX Research", "Design System", "WCAG 2.2"],
      image: "/files/devsu/thumbs/portada.jpg",
      route: "/proyectos/devsu",
      cta: "Ver proyecto y documentos"
    },
    {
      id: "1",
      title: "Apex Sentinels",
      description: "Plataforma de monitoreo en tiempo real de armas utilizando IA y Machine Learning.",
      technologies: ["React", "Node.js", "MongoDB", "Python"],
      image: "/images/ApexSentinels.png",
      link: "https://app.apexsentinels.com/#/login"
    },
    {
      id: "2",
      title: "Gestion de Servidores - Petroecuador",
      description: "Sistema para la automatizacion de consultas y creacion de servidores desde Vmware desde SQL.",
      technologies: ["React", "PHP", "Sql Server 2022", "Vmware"],
      image: "/images/Petroecuador.png",
      link: "https://github.com/JHONTYU12/ManejoServidores" 
    },
    {
      id: "3",
      title: "Sistema contable para microempresas",
      description: "Sitio web enfocado en microempresas para el manejo de asientos contables.",
      technologies: ["React", "TypeScript", "Python", "MongoDB"],
      image: "/images/plutus.png",
      link: "https://github.com/JHONTYU12/plutus-app"
    },
    {
      id: "4", // Cambié el ID para que sea único
      title: "PropSite",
      description: "Sistema para el calculo de propinas para el restaurante GoldenTrack.",
      technologies: ["React", "TypeScript", "MongoDB"],
      image: "/images/Calorias.png",
      link: "https://poetic-frangipane-4e5ae0.netlify.app/" 
    }
  ],
  technologies = [
    { name: "React", category: "Frontend", icon: "/icons/react.svg" },
    { name: "TypeScript", category: "Language", icon: "/icons/typescript.svg" },
    { name: "Node.js", category: "Backend", icon: "/icons/nodejs.svg" },
    { name: "MongoDB", category: "Database", icon: "/icons/mongodb.svg" },
    { name: "Php", category: "Database", icon: "/icons/php.svg" },
    { name: "Docker", category: "DevOps", icon: "/icons/docker.svg" },
    


  ],
  className,
  ...props
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Si llegamos con un #seccion (ej. al volver desde un proyecto), bajamos a esa sección
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    // esperamos un frame para que la página ya esté pintada
    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(id);
      if (element) window.scrollTo({ top: element.offsetTop - 80 });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  // Hook para detectar sección activa
  const activeSection = useScrollSpy(['inicio', 'proyectos', 'tecnologias', 'contacto'], 80);
  
  // Hooks para navegación suave
  const scrollToContacto = useScrollTo('contacto', 80);
  const scrollToProyectos = useScrollTo('proyectos', 80);

  // Función para descargar el CV
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'Josue_Peralta_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PageContainer className={className} {...props}>
      {/* Header - ORGANISMO */}
      <Header
        logo={<Text variant="h3" color="primary">Josué Peralta</Text>}
        navigation={[
          { label: 'Sobre mi', href: '#inicio', active: activeSection === 'inicio' },
          { label: 'Proyectos', href: '#proyectos', active: activeSection === 'proyectos' },
          { label: 'Tecnologías', href: '#tecnologias', active: activeSection === 'tecnologias' },
          { label: 'Contacto', href: '#contacto', active: activeSection === 'contacto' }
        ]}
        actions={<Button variant="outline" onClick={handleDownloadCV}>Descargar CV</Button>}
        fixed
        scrollOffset={80}
      />

      {/* Hero - ORGANISMO */}
      <div id="inicio">
        <Hero
          avatar={userData.avatar ? { src: userData.avatar, alt: userData.name } : undefined}
          name={userData.name}
          title={userData.title}
          description={userData.description}
                    buttons={
            <Stack direction="row" gap={6} justify="center" style={{ flexWrap: 'wrap' }}>
              <Button variant="accent" size="md" onClick={scrollToContacto}>
                Contactar
              </Button>
              <Button variant="outline" size="md" onClick={scrollToProyectos}>
                Ver Proyectos
              </Button>
            </Stack>
          }
        />
        </div>

      {/* Sección de Proyectos - SOLO USANDO MOLÉCULAS Y ÁTOMOS */}
      <SectionContainer backgroundColor={colors.background.secondary} id="proyectos">
        <Stack direction="column" gap={10} style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Text variant="h2" color="primary" align="center">
          Proyectos Destacados
        </Text>
        <ProjectsGrid>
          {featuredProjects.map((project) => (
            <Card
              key={project.id}
              title={project.title}
              subtitle={project.description}
              image={project.image ? { src: project.image, alt: project.title } : undefined}
              actions={
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    // Proyecto con página propia: navegamos dentro del portafolio
                    if (project.route) navigate(project.route);
                    else if (project.link) window.open(project.link, '_blank');
                  }}
                >
                  {project.cta ?? 'Ver Proyecto'}
                </Button>
              }
              elevated
              hoverable
            >
                <ProjectTechnologies technologies={project.technologies} />
            </Card>
          ))}
        </ProjectsGrid>
        </Stack>
      </SectionContainer>

      {/* Sección de Tecnologías - SOLO USANDO MOLÉCULAS Y ÁTOMOS */}
      <SectionContainer backgroundColor={colors.background.primary} id="tecnologias">
        <Stack direction="column" gap={10} style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Text variant="h2" color="primary" align="center">
          Tecnologías que Uso
        </Text>
        <TechnologiesGrid>
          {technologies.map((tech, index) => (
              <TechnologyCard
                key={index}
                name={tech.name}
                category={tech.category}
                icon={tech.icon}
              />
          ))}
        </TechnologiesGrid>
        </Stack>
      </SectionContainer>

      {/* Footer - ORGANISMO */}
      <div id="contacto">
        <Footer
          socialLinks={socialLinks}
          contactInfo={contactInfo}
        />
      </div>
    </PageContainer>
  );
};

export default HomePage; 