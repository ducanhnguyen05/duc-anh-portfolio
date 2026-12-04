/**
 * Screenshot galleries placed in case-study Markdown with `<div data-embed="<id>"></div>`.
 * Only sanitized copies belong in `public/images/projects/`: crop browser chrome and redact
 * IP/MAC addresses, EPC identifiers, readable barcodes and account details before adding.
 */

export interface Screenshot {
  /** Path under `public/`, e.g. `/images/projects/rfid/example.webp`. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Per-image caption. Optional when the gallery has a shared `caption`. */
  caption?: string;
  /** Optional small label shown above the image, e.g. "Before — Prototype". */
  label?: string;
}

export interface ScreenshotGallery {
  /**
   * feature: first image large, the rest below in one row of equal height.
   * compare/pair: side by side; consecutive images with the same label share a column.
   */
  layout: 'feature' | 'compare' | 'pair';
  images: Screenshot[];
  /** One caption for the whole gallery, shown below it. */
  caption?: string;
  note?: string;
}

const rfid = '/images/projects/rfid';
const nosql = '/images/projects/nosql';
const bim = '/images/projects/bim';

export const galleries: Record<string, ScreenshotGallery> = {
  'rfid-tracking-screenshots': {
    layout: 'feature',
    images: [
      {
        src: `${rfid}/rfid-tracking-dashboard.webp`,
        width: 1014,
        height: 559,
        alt: 'RFID tracking dashboard with tag counters and a table of tracked items showing reader, antenna, signal strength, last seen time and status.',
        caption:
          'Live RFID tracking dashboard displaying detected assets, antenna readings and item status.',
      },
      {
        src: `${rfid}/rfid-item-search.webp`,
        width: 1005,
        height: 553,
        alt: 'Item search page showing a found item, its last-detected location and an activity timeline of RFID detections.',
        caption:
          'Item search with last-detected location information and historical RFID activity.',
      },
      {
        src: `${rfid}/rfid-reader-status.webp`,
        width: 1005,
        height: 553,
        alt: 'Reader status page with active reader count, detections in the last 24 hours and per-antenna activity for an online and an offline reader.',
        caption:
          'Reader monitoring interface displaying connectivity, antenna activity and detection statistics.',
      },
    ],
    note: 'Network addresses, tag identifiers and account details are redacted in these screenshots.',
  },
  'rfid-printer-comparison': {
    layout: 'compare',
    images: [
      {
        src: `${rfid}/rfid-printer-before.webp`,
        width: 1005,
        height: 550,
        alt: 'Original label printing interface with a registration form, logo selection and print buttons on a blue background.',
        caption: 'Original Django-based label printing interface.',
        label: 'Before — Prototype',
      },
      {
        src: `${rfid}/rfid-printer-after.webp`,
        width: 956,
        height: 524,
        alt: 'Modernized label registration interface with a guided form, printing purpose options, live label preview and RFID tag information panel.',
        caption: 'Modernized React interface with guided registration and live label preview.',
        label: 'After — Operational application',
      },
    ],
  },
  'rfid-printing-demo': {
    layout: 'pair',
    images: [
      {
        src: `${rfid}/rfid-print-workflow.webp`,
        width: 977,
        height: 544,
        alt: 'Browser print dialog showing a label preview sent to a Toshiba RFID printer, next to the application with the live label preview and RFID tag information.',
        caption:
          'Label preview and browser-based printing workflow using the Toshiba RFID printer.',
      },
      {
        src: `${rfid}/rfid-printed-labels.webp`,
        width: 898,
        height: 427,
        alt: 'Seven printed RFID labels laid out on a laptop keyboard, from early text-only test labels to the final bordered label design with logo.',
        caption: 'Physical RFID labels showing the evolution of the label design.',
      },
    ],
    note: 'Barcodes and tag identifiers are redacted.',
  },
  'nosql-redis-comparison': {
    layout: 'compare',
    images: [
      {
        src: `${nosql}/nosql-redis-before.webp`,
        width: 694,
        height: 503,
        alt: 'Fill-in-the-blank Redis exercise where the LINSERT command is entered as five separate fields, each validated individually.',
        label: 'Before — Fill-in-the-blank',
      },
      {
        src: `${nosql}/nosql-redis-after.webp`,
        width: 1259,
        height: 727,
        alt: 'Moodle CodeRunner question with a complete Redis LINSERT command in the answer editor and a results table where the expected and received output match.',
        label: 'After — CodeRunner integration',
      },
    ],
    caption:
      'Transition from individual command-field validation to executable Redis assignments with automated output comparison.',
  },
  'nosql-mongodb-comparison': {
    layout: 'compare',
    images: [
      {
        src: `${nosql}/nosql-mongodb-before.webp`,
        width: 653,
        height: 576,
        alt: 'Fill-in-the-blank MongoDB exercise where a count query on the users collection is completed field by field.',
        label: 'Before — Fill-in-the-blank',
      },
      {
        src: `${nosql}/nosql-mongodb-after.webp`,
        width: 1035,
        height: 700,
        alt: 'Moodle CodeRunner question with a complete MongoDB count query in the answer editor and a results table comparing expected and received output.',
        label: 'After — CodeRunner integration',
      },
    ],
    caption:
      'MongoDB integration supporting complete command submissions and automated evaluation within Moodle CodeRunner.',
  },

  /* ---------------------------------------------------------------- BIM-1
   * Synthetic demo projects only (Riverside Clinic, demo house). Test account names
   * are redacted. The original 2025 prototype screenshots are historical context.
   */
  'bim-evolution': {
    layout: 'compare',
    images: [
      {
        src: `${bim}/bim-prototype-viewer.webp`,
        width: 1530,
        height: 444,
        alt: 'Original 2025 prototype: a house model with a curved roof in a basic browser viewer, with a code toolbar and a small properties popup for the selected roof.',
        caption: 'Basic IFC visualization and property inspection.',
        label: 'Original team prototype — 2025',
      },
      {
        src: `${bim}/bim-prototype-portal.webp`,
        width: 1514,
        height: 534,
        alt: 'Original 2025 prototype: a worker portal page with three department cards for Management, Logistics and Service Manual.',
        caption: 'Department portal from the same prototype.',
        label: 'Original team prototype — 2025',
      },
      {
        src: `${bim}/bim-viewer-fzk-haus.webp`,
        width: 1400,
        height: 860,
        alt: 'Redeveloped viewer showing a house model with a selected window, and a side panel with IFC class, container, materials, property sets and quantities.',
        caption:
          'Interactive viewer with structured properties, quantities and spatial navigation.',
        label: 'Independent redevelopment — 2026',
      },
    ],
    note: 'The screenshots use different building models and show the project’s evolution, not a controlled comparison.',
  },
  'bim-viewer': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-viewer-saved-model.webp`,
        width: 1400,
        height: 860,
        alt: 'Viewer with a demo house model saved to a project. A selected wall is highlighted, and the side panel lists its property sets, quantities, project reference, version history and spatial structure.',
        caption:
          'A model saved as a project version. For the selected wall, all 15 stored values match what the viewer reads from the file (an example check for one element).',
      },
    ],
  },
  'bim-import-preview': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-excel-import.webp`,
        width: 1280,
        height: 800,
        alt: 'Excel import preview for a logistics catalog, marked as not applied, with summary counts and tables of new materials, opening stock and deliveries.',
        caption:
          'Excel import preview: rows are validated and summarized before anything is applied (synthetic test data).',
      },
    ],
    note: 'The test account name is redacted.',
  },
  'bim-construction': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-task-progress.webp`,
        width: 1440,
        height: 900,
        alt: 'Manager view of a clinic building model with elements colored by task status, a legend with counts per status, and tasks listed for the selected distribution board.',
        caption: 'Building elements colored by task status, with the tasks on the selected element.',
      },
      {
        src: `${bim}/bim-manager-new-task.webp`,
        width: 1440,
        height: 900,
        alt: 'Manager creating a task for a selected ceiling light, with title, instructions, assigned worker, deadline and priority fields.',
        caption: 'Creating a task directly from a selected IFC element.',
      },
      {
        src: `${bim}/bim-worker-tasks-mobile.webp`,
        width: 390,
        height: 844,
        alt: 'Mobile view of a worker’s assigned tasks with status, deadline and priority for each task.',
        caption: 'Role-specific task list on mobile.',
      },
    ],
  },
  'bim-logistics': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-worker-materials-partly-ready.webp`,
        width: 1440,
        height: 900,
        alt: 'Worker task list where a door task shows materials partly ready and at risk: one lever handle set is missing, with an estimate from a planned delivery.',
        caption:
          '1 · A missing handle set puts the door task at risk; the estimate comes from a planned delivery.',
      },
      {
        src: `${bim}/bim-delivery-receipt.webp`,
        width: 1440,
        height: 900,
        alt: 'Logistics user recording receipt of an expected delivery of four lever handle sets.',
        caption: '2 · Logistics records the delivery as received.',
      },
      {
        src: `${bim}/bim-worker-materials-ready.webp`,
        width: 1440,
        height: 900,
        alt: 'The same worker task list after the delivery: the door task’s materials are reserved and shown as ready.',
        caption: '3 · With stock received and reserved for the task, its materials show as ready.',
      },
    ],
    caption:
      'Readiness is calculated from operational records (requirements, receipts and reservations), not estimated by the language model.',
  },
  'bim-ai-assistant': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-assistant-highlight.webp`,
        width: 1440,
        height: 900,
        alt: 'Assistant panel with database references to a task and a door element; the 3D view shows only the referenced door after the user chose to isolate it.',
        caption:
          'Answers carry database-backed references; at the user’s request, the viewer highlights and isolates the referenced element.',
      },
      {
        src: `${bim}/bim-assistant-references.webp`,
        width: 1440,
        height: 900,
        alt: 'Assistant panel listing references to a task and its door element, each with a Focus action, next to the selected element’s properties and tasks.',
        caption: 'References link a task to its building element, each with a Focus action.',
      },
      {
        src: `${bim}/bim-assistant-logistics.webp`,
        width: 1440,
        height: 900,
        alt: 'Assistant answer for a logistics user listing material shortages and expected deliveries, with references from the database.',
        caption: 'Shortages and expected deliveries listed from database records (partial view of a longer answer).',
      },
    ],
  },
  'bim-ai-permissions': {
    layout: 'feature',
    images: [
      {
        src: `${bim}/bim-assistant-permissions.webp`,
        width: 1440,
        height: 900,
        alt: 'A worker asks the assistant about another user’s overdue tasks; the assistant replies that the worker’s role does not include this information.',
        caption:
          'Permission-aware behavior: a worker asks about another user’s overdue tasks, and the assistant declines because the role does not include that information.',
      },
    ],
  },
};
