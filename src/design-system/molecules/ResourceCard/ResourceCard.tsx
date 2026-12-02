/**
 * MOLÉCULA - RESOURCE CARD
 *
 * Tarjeta para mostrar un recurso con miniatura: un documento PDF,
 * una presentación o un archivo de Figma.
 *
 * Jerarquía del diseño atómico:
 * - Tokens: colores, espaciado, radios
 * - Átomos: Text, Button, TechnologyTag
 * - Moléculas: ResourceCard ← ESTE COMPONENTE
 */

import React from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius } from '../../tokens';
import { Text, Button } from '../../atoms';

interface ResourceAction {
  label: string;
  href: string;
  download?: boolean;
}

export interface ResourceCardProps {
  /** Imagen en miniatura */
  thumbnail: string;
  /** Texto alternativo de la miniatura */
  thumbnailAlt?: string;
  /** Proporción de la miniatura: documento (vertical) o pantalla (horizontal) */
  layout?: 'document' | 'wide';
  /** Etiqueta pequeña sobre el título (ej. "PDF · 22 páginas") */
  badge?: string;
  title: string;
  description?: string;
  /** Línea extra de información */
  meta?: string;
  /** Acción principal: también se activa al hacer clic en la miniatura */
  primary: ResourceAction;
  /** Acción secundaria (ej. descargar) */
  secondary?: ResourceAction;
  className?: string;
}

const StyledCard = styled.article`
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: ${colors.background.card};
  border: 1px solid ${colors.border.primary};
  border-radius: ${borderRadius.xl};
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${colors.border.accent};
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);
  }
`;

// La miniatura es un link: se puede abrir con clic, Ctrl+clic o teclado
const ThumbLink = styled.a<{ $layout: 'document' | 'wide' }>`
  display: block;
  position: relative;
  aspect-ratio: ${({ $layout }) => ($layout === 'document' ? '5 / 4' : '16 / 7')};
  overflow: hidden;
  background: ${({ $layout }) =>
    $layout === 'document'
      ? `radial-gradient(circle at 50% 30%, ${colors.background.elevated}, ${colors.background.tertiary})`
      : colors.background.elevated};
  border-bottom: 1px solid ${colors.border.primary};

  img {
    width: 100%;
    height: 100%;
    /* Documentos: se ve la página completa, como una hoja. Figma: llena todo el espacio */
    object-fit: ${({ $layout }) => ($layout === 'document' ? 'contain' : 'cover')};
    padding: ${({ $layout }) => ($layout === 'document' ? `${spacing[10]} ${spacing[6]} ${spacing[5]}` : '0')};
    filter: ${({ $layout }) => ($layout === 'document' ? 'drop-shadow(0 10px 24px rgba(0, 0, 0, 0.55))' : 'none')};
    transition: transform 0.4s ease;
  }

  ${StyledCard}:hover & img {
    transform: scale(1.04);
  }

  &:focus-visible {
    outline: 2px solid ${colors.border.accent};
    outline-offset: -2px;
  }
`;

const Badge = styled.span`
  position: absolute;
  top: ${spacing[3]};
  left: ${spacing[3]};
  padding: ${spacing[1]} ${spacing[3]};
  border-radius: ${borderRadius.full};
  background: rgba(10, 10, 10, 0.78);
  border: 1px solid ${colors.border.secondary};
  color: ${colors.text.secondary};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  backdrop-filter: blur(6px);
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing[2]};
  padding: ${spacing[6]};
  flex: 1;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing[3]};
  padding: ${spacing[4]} ${spacing[6]};
  border-top: 1px solid ${colors.border.primary};
  background-color: ${colors.background.secondary};
`;

export const ResourceCard: React.FC<ResourceCardProps> = ({
  thumbnail,
  thumbnailAlt,
  layout = 'document',
  badge,
  title,
  description,
  meta,
  primary,
  secondary,
  className,
}) => {
  return (
    <StyledCard className={className}>
      <ThumbLink
        $layout={layout}
        href={primary.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${primary.label}: ${title}`}
      >
        <img src={thumbnail} alt={thumbnailAlt ?? `Miniatura de ${title}`} loading="lazy" />
        {badge && <Badge>{badge}</Badge>}
      </ThumbLink>

      <Body>
        <Text variant="h5" color="primary">{title}</Text>
        {description && (
          <Text variant="bodySmall" color="tertiary">{description}</Text>
        )}
        {meta && (
          <Text variant="caption" color="accent">{meta}</Text>
        )}
      </Body>

      <Actions>
        <Button
          variant="accent"
          size="sm"
          href={primary.href}
          target="_blank"
          download={primary.download}
        >
          {primary.label}
        </Button>
        {secondary && (
          <Button
            variant="outline"
            size="sm"
            href={secondary.href}
            target={secondary.download ? undefined : '_blank'}
            download={secondary.download}
          >
            {secondary.label}
          </Button>
        )}
      </Actions>
    </StyledCard>
  );
};

export default ResourceCard;
