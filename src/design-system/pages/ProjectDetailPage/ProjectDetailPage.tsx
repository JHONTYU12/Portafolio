/**
 * PÁGINA - PROJECT DETAIL PAGE
 *
 * Página de detalle de un proyecto: en vez de mandar a un link externo,
 * "Ver Proyecto" abre esta página con todo el material del proyecto:
 * links de Figma, prototipo, presentación con miniaturas y documentos.
 *
 * Los datos vienen de src/data/projects (uno por proyecto, por slug).
 *
 * Jerarquía del diseño atómico:
 * - Tokens → Átomos (Text, Button, Stack, TechnologyTag)
 * - Moléculas (ResourceCard)
 * - Organismos (SlideGallery, Footer)
 * - Páginas: ProjectDetailPage ← ESTE COMPONENTE
 */

import React, { useEffect } from 'react';
import styled from 'styled-components';
import { Link, Navigate, useParams } from 'react-router-dom';
import { colors, spacing, borderRadius, zIndex } from '../../tokens';
import { Text, Button, Stack } from '../../atoms';
import { TechnologyTag } from '../../atoms/TechnologyTag/TechnologyTag';
import { ResourceCard } from '../../molecules';
import { Footer, SlideGallery } from '../../organisms';
import { projectDetails } from '../../../data/projects';
import { socialLinks, contactInfo } from '../../../data/contact';

const TOPBAR_HEIGHT = 72;

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background.primary};
  color: ${colors.text.primary};
`;

/* ---------- Barra superior ---------- */

const TopBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${zIndex.sticky};
  height: ${TOPBAR_HEIGHT}px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[6]};
  padding: 0 ${spacing[8]};
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${colors.border.primary};

  @media (max-width: 768px) {
    padding: 0 ${spacing[4]};
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${spacing[2]};
  min-height: 44px;
  color: ${colors.text.secondary};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: ${colors.text.accent};
  }
`;

const SectionNav = styled.nav`
  display: flex;
  gap: ${spacing[8]};

  a {
    color: ${colors.text.tertiary};
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.2s ease;
  }
  a:hover {
    color: ${colors.text.accent};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

/* ---------- Secciones ---------- */

const Section = styled.section<{ $alt?: boolean }>`
  padding: ${spacing[20]} ${spacing[6]};
  background-color: ${({ $alt }) => ($alt ? colors.background.secondary : colors.background.primary)};
  scroll-margin-top: ${TOPBAR_HEIGHT}px;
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
    padding: ${spacing[16]} ${spacing[4]};
  }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Hero = styled.section`
  padding: calc(${TOPBAR_HEIGHT}px + ${spacing[20]}) ${spacing[6]} ${spacing[20]};
  background:
    radial-gradient(ellipse at 80% 0%, rgba(14, 165, 233, 0.14), transparent 55%),
    ${colors.background.primary};

  @media (max-width: 768px) {
    padding: calc(${TOPBAR_HEIGHT}px + ${spacing[10]}) ${spacing[4]} ${spacing[16]};
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: ${spacing[12]};
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2.5rem, 6vw, 4rem);
  line-height: 1.05;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${colors.text.primary};

  span {
    color: ${colors.text.accent};
  }
`;

const CoverLink = styled.a`
  display: block;
  border-radius: ${borderRadius['2xl']};
  overflow: hidden;
  border: 1px solid ${colors.border.secondary};
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
  transition: transform 0.3s ease, border-color 0.3s ease;

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: ${colors.border.accent};
  }
`;

const TwoCols = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing[6]};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div<{ $highlight?: boolean }>`
  padding: ${spacing[8]};
  border-radius: ${borderRadius.xl};
  background: ${colors.background.card};
  border: 1px solid ${({ $highlight }) => ($highlight ? colors.primary[800] : colors.border.primary)};
  border-left: 4px solid ${({ $highlight }) => ($highlight ? colors.text.accent : colors.border.secondary)};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${spacing[6]};
  margin-top: ${spacing[10]};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Stat = styled.div`
  padding-top: ${spacing[4]};
  border-top: 2px solid ${colors.primary[700]};

  strong {
    display: block;
    font-size: clamp(1.75rem, 3.5vw, 2.5rem);
    font-weight: 800;
    color: ${colors.text.primary};
    line-height: 1.1;
    margin-bottom: ${spacing[2]};
  }
`;

const ResourceGrid = styled.div<{ $min: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${({ $min }) => $min}px, 1fr));
  gap: ${spacing[6]};

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const LinkGroups = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: start;
  gap: ${spacing[6]};
  margin-top: ${spacing[10]};

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const LinkList = styled.ul`
  list-style: none;
  margin: ${spacing[4]} 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${spacing[1]};
`;

const ExternalItem = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[3]};
  padding: ${spacing[3]} ${spacing[4]};
  border-radius: ${borderRadius.lg};
  text-decoration: none;
  color: ${colors.text.secondary};
  transition: background 0.2s ease, color 0.2s ease;

  small {
    display: block;
    color: ${colors.text.muted};
    font-size: 0.8rem;
    margin-top: 2px;
  }

  &::after {
    content: '↗';
    color: ${colors.text.muted};
    transition: color 0.2s ease, transform 0.2s ease;
  }

  &:hover {
    background: ${colors.background.elevated};
    color: ${colors.text.primary};
  }
  &:hover::after {
    color: ${colors.text.accent};
    transform: translate(2px, -2px);
  }
  &:focus-visible {
    outline: 2px solid ${colors.border.accent};
    outline-offset: 1px;
  }
`;

const SectionHeader: React.FC<{ overline: string; title: string; description?: string; children?: React.ReactNode }> = ({
  overline,
  title,
  description,
  children,
}) => (
  <Stack direction="row" justify="space-between" align="flex-end" gap={6} style={{ flexWrap: 'wrap', marginBottom: spacing[10] }}>
    <Stack direction="column" gap={3} style={{ maxWidth: 680 }}>
      <Text variant="overline" color="accent">{overline}</Text>
      <Text variant="h2" color="primary">{title}</Text>
      {description && <Text variant="body" color="tertiary">{description}</Text>}
    </Stack>
    {children}
  </Stack>
);

export const ProjectDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const project = projectDetails[slug];

  // Al entrar a la página empezamos arriba
  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) document.title = `${project.title} ${project.titleHighlight ?? ''} · Josué Peralta`;
    return () => {
      document.title = 'Josué Peralta';
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const { figma, presentation, documents } = project;

  return (
    <PageContainer>
      <TopBar>
        <BackLink to="/#proyectos">← Volver al portafolio</BackLink>
        <SectionNav aria-label="Secciones del proyecto">
          <a href="#figma">Figma</a>
          <a href="#presentacion">Presentación</a>
          <a href="#documentos">Documentos</a>
        </SectionNav>
        <Text variant="h5" color="primary">Josué Peralta</Text>
      </TopBar>

      <main>
        {/* Portada del proyecto */}
        <Hero>
          <Inner>
            <HeroGrid>
              <Stack direction="column" gap={6}>
                <Text variant="overline" color="accent">{project.eyebrow}</Text>
                <Title>
                  {project.title} {project.titleHighlight && <span>{project.titleHighlight}</span>}
                </Title>
                <Text variant="bodyLarge" color="secondary">{project.summary}</Text>
                <Text variant="bodySmall" color="muted">Rol: {project.role}</Text>
                <Stack direction="row" gap={2} style={{ flexWrap: 'wrap' }}>
                  {project.tags.map((tag) => (
                    <TechnologyTag key={tag} variant="primary" size="sm">{tag}</TechnologyTag>
                  ))}
                </Stack>
                <Stack direction="row" gap={4} style={{ flexWrap: 'wrap', marginTop: spacing[2] }}>
                  {project.primaryActions.map((action) => (
                    <Button
                      key={action.label}
                      variant={action.variant ?? 'outline'}
                      href={action.href}
                      target={action.internal ? undefined : '_blank'}
                    >
                      {action.label}
                    </Button>
                  ))}
                </Stack>
              </Stack>

              <CoverLink href="#presentacion" aria-label="Ir a la presentación">
                <img src={project.cover} alt={`Portada de la presentación ${project.title} ${project.titleHighlight ?? ''}`} />
              </CoverLink>
            </HeroGrid>
          </Inner>
        </Hero>

        {/* Reto, solución y datos */}
        <Section $alt id="contexto">
          <Inner>
            <TwoCols>
              <Panel>
                <Stack direction="column" gap={3}>
                  <Text variant="overline" color="muted">{project.challenge.title}</Text>
                  <Text variant="body" color="secondary">{project.challenge.text}</Text>
                </Stack>
              </Panel>
              <Panel $highlight>
                <Stack direction="column" gap={3}>
                  <Text variant="overline" color="accent">{project.solution.title}</Text>
                  <Text variant="body" color="secondary">{project.solution.text}</Text>
                </Stack>
              </Panel>
            </TwoCols>
            <StatsGrid>
              {project.stats.map((stat) => (
                <Stat key={stat.value}>
                  <strong>{stat.value}</strong>
                  <Text variant="bodySmall" color="tertiary">{stat.label}</Text>
                </Stat>
              ))}
            </StatsGrid>
          </Inner>
        </Section>

        {/* Figma */}
        <Section id="figma">
          <Inner>
            <SectionHeader overline="Diseño" title={figma.title} description={figma.description} />
            <ResourceGrid $min={420}>
              {figma.main.map((item) => (
                <ResourceCard
                  key={item.id}
                  layout="wide"
                  thumbnail={item.thumbnail}
                  badge={item.badge}
                  title={item.title}
                  description={item.description}
                  meta={item.meta}
                  primary={item.primary}
                  secondary={item.secondary}
                />
              ))}
            </ResourceGrid>

            <LinkGroups>
              {figma.groups.map((group) => (
                <Panel key={group.title} style={{ padding: spacing[5] }}>
                  <Text variant="overline" color="muted" style={{ paddingLeft: spacing[4] }}>{group.title}</Text>
                  <LinkList>
                    {group.links.map((link) => (
                      <li key={link.href + link.label}>
                        <ExternalItem href={link.href} target="_blank" rel="noopener noreferrer">
                          <span>
                            {link.label}
                            {link.description && <small>{link.description}</small>}
                          </span>
                        </ExternalItem>
                      </li>
                    ))}
                  </LinkList>
                </Panel>
              ))}
            </LinkGroups>
          </Inner>
        </Section>

        {/* Presentación */}
        <Section $alt id="presentacion">
          <Inner>
            <SectionHeader overline="Sustentación" title={presentation.title} description={presentation.description}>
              <Stack direction="row" gap={3} style={{ flexWrap: 'wrap' }}>
                {presentation.actions.map((action) => (
                  <Button
                    key={action.label}
                    size="sm"
                    variant={action.variant ?? 'outline'}
                    href={action.href}
                    target={action.download ? undefined : '_blank'}
                    download={action.download}
                  >
                    {action.label}
                  </Button>
                ))}
              </Stack>
            </SectionHeader>
            <SlideGallery slides={presentation.slides} />
          </Inner>
        </Section>

        {/* Documentos */}
        <Section id="documentos">
          <Inner>
            <SectionHeader overline="Entregables" title={documents.title} description={documents.description} />
            <ResourceGrid $min={250}>
              {documents.items.map((doc) => (
                <ResourceCard
                  key={doc.id}
                  layout="document"
                  thumbnail={doc.thumbnail}
                  badge={doc.badge}
                  title={doc.title}
                  description={doc.description}
                  meta={doc.meta}
                  primary={doc.primary}
                  secondary={doc.secondary}
                />
              ))}
            </ResourceGrid>
          </Inner>
        </Section>
      </main>

      <div id="contacto">
        <Footer socialLinks={socialLinks} contactInfo={contactInfo} />
      </div>
    </PageContainer>
  );
};

export default ProjectDetailPage;
