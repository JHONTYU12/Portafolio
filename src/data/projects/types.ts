/**
 * TIPOS - DETALLE DE PROYECTO
 *
 * Forma de los datos que usa la página ProjectDetailPage.
 * Cualquier proyecto nuevo con documentos, Figma o presentación
 * puede reutilizar la misma página solo creando un archivo de datos.
 */

export type ActionVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';

/** Un botón que abre un link */
export interface ProjectAction {
  label: string;
  href: string;
  variant?: ActionVariant;
  /** Descarga el archivo en lugar de abrirlo */
  download?: boolean;
  /** Link dentro de la misma página (ej. "#presentacion") */
  internal?: boolean;
}

/** Tarjeta con miniatura: un documento o un archivo de Figma */
export interface ProjectResource {
  id: string;
  badge?: string;
  title: string;
  description?: string;
  meta?: string;
  thumbnail: string;
  primary: ProjectAction;
  secondary?: ProjectAction;
}

/** Link simple dentro de una lista (ej. cada pantalla de Figma) */
export interface ProjectLink {
  label: string;
  description?: string;
  href: string;
}

export interface ProjectDetail {
  slug: string;
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  summary: string;
  role: string;
  tags: string[];
  cover: string;
  primaryActions: ProjectAction[];
  challenge: { title: string; text: string };
  solution: { title: string; text: string };
  stats: Array<{ value: string; label: string }>;
  figma: {
    title: string;
    description: string;
    main: ProjectResource[];
    groups: Array<{ title: string; links: ProjectLink[] }>;
  };
  presentation: {
    title: string;
    description: string;
    slides: Array<{ src: string; alt: string }>;
    actions: ProjectAction[];
  };
  documents: {
    title: string;
    description: string;
    items: ProjectResource[];
  };
}
