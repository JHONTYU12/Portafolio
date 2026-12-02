/**
 * ORGANISMO - SLIDE GALLERY
 *
 * Galería de miniaturas de una presentación. Al hacer clic en una
 * diapositiva se abre en grande (lightbox) y se puede navegar con
 * las flechas del teclado o los botones. Esc cierra.
 *
 * Jerarquía del diseño atómico:
 * - Tokens: colores, espaciado, radios, z-index
 * - Átomos: Text
 * - Organismos: SlideGallery ← ESTE COMPONENTE
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { colors, spacing, borderRadius, zIndex } from '../../tokens';
import { Text } from '../../atoms';

export interface SlideGalleryProps {
  slides: Array<{ src: string; alt: string }>;
  className?: string;
}

const Grid = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${spacing[4]};
`;

const Thumb = styled.button`
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  aspect-ratio: 16 / 9;
  border: 1px solid ${colors.border.primary};
  border-radius: ${borderRadius.lg};
  overflow: hidden;
  background: ${colors.background.elevated};
  cursor: zoom-in;
  transition: transform 0.25s ease, border-color 0.25s ease;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${colors.border.accent};
  }

  &:focus-visible {
    outline: 2px solid ${colors.border.accent};
    outline-offset: 2px;
  }
`;

const SlideNumber = styled.span`
  position: absolute;
  bottom: ${spacing[2]};
  right: ${spacing[2]};
  padding: 2px ${spacing[2]};
  border-radius: ${borderRadius.md};
  background: rgba(10, 10, 10, 0.75);
  color: ${colors.text.secondary};
  font-size: 0.75rem;
  font-weight: 600;
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.modal};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing[4]};
  padding: ${spacing[6]};
  background: rgba(0, 0, 0, 0.92);
`;

const Figure = styled.figure`
  margin: 0;
  width: min(1280px, 100%);
  max-height: calc(100vh - 160px);
  display: flex;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: calc(100vh - 160px);
    border-radius: ${borderRadius.lg};
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing[4]};
`;

const IconButton = styled.button`
  width: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${borderRadius.full};
  border: 1px solid ${colors.border.secondary};
  background: ${colors.background.tertiary};
  color: ${colors.text.primary};
  font-size: 1.25rem;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${colors.border.accent};
    background: ${colors.background.elevated};
  }

  &:focus-visible {
    outline: 2px solid ${colors.border.accent};
    outline-offset: 2px;
  }
`;

const CloseButton = styled(IconButton)`
  position: absolute;
  top: ${spacing[4]};
  right: ${spacing[4]};
`;

export const SlideGallery: React.FC<SlideGalleryProps> = ({ slides, className }) => {
  // índice de la diapositiva abierta (null = cerrado)
  const [current, setCurrent] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setCurrent(null);
    // devolvemos el foco a la miniatura que abrió el lightbox
    lastTrigger.current?.focus();
  }, []);

  const go = useCallback(
    (step: number) => {
      setCurrent((i) => (i === null ? i : (i + step + slides.length) % slides.length));
    },
    [slides.length]
  );

  const isOpen = current !== null;

  // Teclado + bloquear el scroll de la página mientras está abierto
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, go]);

  return (
    <div className={className}>
      <Grid>
        {slides.map((slide, index) => (
          <li key={slide.src}>
            <Thumb
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setCurrent(index);
              }}
              aria-label={`Ver en grande: ${slide.alt}`}
            >
              <img src={slide.src} alt="" loading="lazy" />
              <SlideNumber>{String(index + 1).padStart(2, '0')}</SlideNumber>
            </Thumb>
          </li>
        ))}
      </Grid>

      {current !== null && (
        <Overlay
          role="dialog"
          aria-modal="true"
          aria-label="Presentación"
          onClick={(e) => {
            // clic fuera de la imagen cierra
            if (e.target === e.currentTarget) close();
          }}
        >
          <CloseButton ref={closeRef} type="button" onClick={close} aria-label="Cerrar">
            ✕
          </CloseButton>

          <Figure>
            <img src={slides[current].src} alt={slides[current].alt} />
          </Figure>

          <Controls>
            <IconButton type="button" onClick={() => go(-1)} aria-label="Diapositiva anterior">
              ←
            </IconButton>
            <span aria-live="polite">
              <Text variant="bodySmall" color="secondary">
                {current + 1} / {slides.length}
              </Text>
            </span>
            <IconButton type="button" onClick={() => go(1)} aria-label="Diapositiva siguiente">
              →
            </IconButton>
          </Controls>
        </Overlay>
      )}
    </div>
  );
};

export default SlideGallery;
