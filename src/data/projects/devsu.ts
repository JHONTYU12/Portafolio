/**
 * DATOS - PROYECTO DEVSU
 *
 * Toda la información de la página de detalle del reto de Devsu vive aquí.
 * La página (ProjectDetailPage) solo pinta estos datos, así que para
 * cambiar un link, un texto o agregar un documento basta con editar este archivo.
 *
 * Los archivos (PDF, PPTX e imágenes) están en /public/files/devsu/
 */

import type { ProjectDetail } from './types';

// Ruta base de los archivos públicos del proyecto
const BASE = '/files/devsu';

// Archivo de Figma (sistema de diseño + prototipo)
const FIGMA_KEY = 'nM5VmDM0AkvMicvCJoKTUX';
const figmaDesign = (nodeId?: string) =>
  `https://www.figma.com/design/${FIGMA_KEY}${nodeId ? `?node-id=${nodeId}` : ''}`;
const figmaProto = (nodeId: string) =>
  `https://www.figma.com/proto/${FIGMA_KEY}?node-id=${nodeId}&starting-point-node-id=${nodeId.replace('-', '%3A')}&scaling=scale-down`;

export const devsuProject: ProjectDetail = {
  slug: 'devsu',
  eyebrow: 'Devsu · Design Challenge V2 · Octubre 2026',
  title: 'Ayudar sin',
  titleHighlight: 'suplantar',
  summary:
    'Una Red de apoyo para que las familias de los asegurados mayores de Seguros Vitalis ayuden de forma legítima, coordinada y trazable, sin que el titular pierda el control ni necesite usar una app.',
  role: 'UX · UI · Design System',
  tags: ['Figma', 'UX Research', 'Service Design', 'Design System', 'WCAG 2.2', 'Prototipado'],
  cover: `${BASE}/thumbs/portada.jpg`,

  primaryActions: [
    { label: 'Abrir prototipo', href: figmaProto('7-2'), variant: 'accent' },
    { label: 'Ver en Figma', href: figmaDesign(), variant: 'outline' },
    { label: 'Ver presentación', href: '#presentacion', variant: 'ghost', internal: true },
  ],

  challenge: {
    title: 'El reto',
    text: 'Hoy los familiares hacen trámites con la clave del asegurado mayor porque el servicio no les da un lugar propio. Para la aseguradora eso es indistinguible de una suplantación: no se sabe quién actuó y el titular no siempre se entera.',
  },
  solution: {
    title: 'La solución',
    text: 'Una Red de apoyo: el titular autoriza a quien le ayuda por llamada, SMS u oficina; cada familiar gestiona desde la app con su propia identidad; todo queda registrado y el titular recibe un aviso simple, con la opción de decir que no en cualquier momento.',
  },

  stats: [
    { value: '6 / 10', label: 'hogares con un asegurado mayor comparten su clave' },
    { value: '61,6%', label: 'de los mayores no usa internet' },
    { value: '43%', label: 'de los cuidadores se coordina con otra persona' },
    { value: '312 mil', label: 'autorizaciones caducan sin usarse cada año' },
  ],

  figma: {
    title: 'Figma',
    description:
      'El sistema de diseño completo (tokens → átomos → moléculas → organismos → pantallas) y el prototipo navegable con los tres flujos.',
    main: [
      {
        id: 'figma-ds',
        badge: 'Figma · Diseño',
        title: 'Sistema de diseño y pantallas',
        description:
          'Fundamentos, átomos, moléculas, organismos, tabla de trazabilidad y las 12 pantallas del prototipo.',
        meta: '62 variables · 8 estilos de texto · 12 pantallas',
        thumbnail: `${BASE}/thumbs/figma-design-system.jpg`,
        primary: { label: 'Abrir en Figma', href: figmaDesign() },
      },
      {
        id: 'figma-proto',
        badge: 'Figma · Prototipo',
        title: 'Prototipo navegable',
        description:
          'Tres flujos: solicitud de vínculo, trámite en nombre del titular y conflicto entre cuidadores.',
        meta: 'Mobile · 390 × 844',
        thumbnail: `${BASE}/thumbs/figma-prototipo.jpg`,
        primary: { label: 'Abrir prototipo', href: figmaProto('7-2') },
      },
    ],
    groups: [
      {
        title: 'Flujos del prototipo',
        links: [
          { label: 'Solicitud de vínculo', description: 'Andrea pide ser cuidadora de Mercedes', href: figmaProto('7-2') },
          { label: 'Trámite en nombre del titular', description: 'Agendar una cita actuando por Mercedes', href: figmaProto('7-210') },
          { label: 'Conflicto entre cuidadores', description: 'Luis intenta lo que Andrea ya empezó', href: figmaProto('9-463') },
        ],
      },
      {
        title: 'Sistema de diseño',
        links: [
          { label: '00 · Fundamentos', description: 'Color, tipografía, espaciado y elevación', href: figmaDesign('3-3') },
          { label: '01 · Átomos', description: 'Iconos, botón, chip, avatar y casilla', href: figmaDesign('4-2') },
          { label: '02 · Moléculas', description: 'Banner “Actuando por”, filas, alertas…', href: figmaDesign('5-36') },
          { label: '03 · Organismos', description: 'Barras, navegación y tarjeta de persona', href: figmaDesign('6-76') },
          { label: '04 · Trazabilidad', description: 'Del token a la pantalla', href: figmaDesign('11-116') },
        ],
      },
      {
        title: 'Pantallas',
        links: [
          { label: '01 · Inicio (Andrea)', href: figmaDesign('7-2') },
          { label: '02 · Pedir ser cuidador', href: figmaDesign('7-107') },
          { label: '03 · Esperando a Mercedes', href: figmaDesign('7-168') },
          { label: '04 · Perfil de Mercedes', href: figmaDesign('7-210') },
          { label: '05 · Elegir horario', href: figmaDesign('8-257') },
          { label: '06 · Confirmar en su nombre', href: figmaDesign('8-331') },
          { label: '07 · Cita agendada', href: figmaDesign('8-393') },
          { label: '08 · Actividad de Mercedes', href: figmaDesign('8-427') },
          { label: '09 · Mis permisos', href: figmaDesign('8-497') },
          { label: 'L1 · Inicio (Luis)', href: figmaDesign('9-463') },
          { label: 'L2 · Trámite en curso', href: figmaDesign('9-540') },
          { label: 'L3 · Aviso enviado a Andrea', href: figmaDesign('9-609') },
        ],
      },
    ],
  },

  presentation: {
    title: 'Presentación',
    description: '13 diapositivas: el relato completo de la sustentación. Haz clic en una para verla en grande.',
    slides: [
      'Portada',
      'El reto',
      'Lo que dicen los datos',
      'Diagnóstico',
      'Pregunta de diseño',
      'Alternativas',
      'Decisión: Red de apoyo',
      'Consentimiento',
      'Prototipo · flujo de Andrea',
      'Momento no ideal',
      'Sistema de diseño',
      'Medición e IA',
      'Cierre',
    ].map((title, i) => {
      const n = String(i + 1).padStart(2, '0');
      return { src: `${BASE}/slides/slide-${n}.jpg`, alt: `Diapositiva ${i + 1}: ${title}` };
    }),
    actions: [
      { label: 'Ver PDF', href: `${BASE}/docs/Josue-Peralta_Ayudar-sin-suplantar_Presentacion.pdf`, variant: 'accent' },
      { label: 'Descargar PowerPoint', href: `${BASE}/docs/Josue-Peralta_Ayudar-sin-suplantar_Presentacion.pptx`, variant: 'outline', download: true },
      { label: 'Versión web', href: 'https://claude.ai/artifact/GVTQ6FeasFRqpBg6oSoDig', variant: 'ghost' },
    ],
  },

  documents: {
    title: 'Documentos',
    description: 'Todo lo que se entregó a Devsu. Puedes abrirlos en el navegador o descargarlos.',
    items: [
      {
        id: 'doc-tecnico',
        badge: 'PDF · 22 páginas',
        title: 'Documento técnico',
        description:
          'El razonamiento completo por fases: diagnóstico, alternativas y decisión, modelo de servicio, permisos, flujos, sistema de diseño y WCAG 2.2.',
        thumbnail: `${BASE}/thumbs/tecnico.jpg`,
        primary: { label: 'Ver', href: `${BASE}/docs/Josue-Peralta_Tecnico.pdf` },
        secondary: { label: 'Descargar', href: `${BASE}/docs/Josue-Peralta_Tecnico.pdf`, download: true },
      },
      {
        id: 'doc-gerencia',
        badge: 'PDF · 8 páginas',
        title: 'Resumen para gerencia',
        description:
          'El problema, las opciones y la propuesta en lenguaje de negocio: qué gana cada parte, riesgos, hoja de ruta e indicadores.',
        thumbnail: `${BASE}/thumbs/gerencia.jpg`,
        primary: { label: 'Ver', href: `${BASE}/docs/Josue-Peralta_BP.pdf` },
        secondary: { label: 'Descargar', href: `${BASE}/docs/Josue-Peralta_BP.pdf`, download: true },
      },
      {
        id: 'doc-presentacion',
        badge: 'PDF · 13 diapositivas',
        title: 'Presentación',
        description: 'El relato para la sustentación. También disponible en PowerPoint con notas del orador.',
        thumbnail: `${BASE}/slides/slide-01.jpg`,
        primary: { label: 'Ver', href: `${BASE}/docs/Josue-Peralta_Ayudar-sin-suplantar_Presentacion.pdf` },
        secondary: { label: 'PowerPoint', href: `${BASE}/docs/Josue-Peralta_Ayudar-sin-suplantar_Presentacion.pptx`, download: true },
      },
      {
        id: 'doc-carta',
        badge: 'PDF · 1 página',
        title: 'Carta de entrega',
        description: 'La carta que acompañó la entrega: la solución en breve, los enlaces y el orden sugerido de lectura.',
        thumbnail: `${BASE}/thumbs/carta.jpg`,
        primary: { label: 'Ver', href: `${BASE}/docs/Josue-Peralta_Carta-de-entrega-Devsu.pdf` },
        secondary: { label: 'Descargar', href: `${BASE}/docs/Josue-Peralta_Carta-de-entrega-Devsu.pdf`, download: true },
      },
    ],
  },
};
