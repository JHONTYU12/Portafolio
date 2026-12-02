/**
 * DATOS - PROYECTOS CON PÁGINA DE DETALLE
 *
 * Para agregar otro proyecto con página propia:
 * 1. Crea su archivo de datos (como devsu.ts)
 * 2. Agrégalo a este objeto con su slug
 * 3. En HomePage, ponle `route: '/proyectos/<slug>'`
 */

import { devsuProject } from './devsu';
import type { ProjectDetail } from './types';

export const projectDetails: Record<string, ProjectDetail> = {
  [devsuProject.slug]: devsuProject,
};

export * from './types';
