/**
 * Coordenadas en % sobre public/senado.jpg (1000×563).
 */
export type HotspotShape =
  | { type: "rect"; x: number; y: number; w: number; h: number }
  | { type: "circle"; cx: number; cy: number; r: number }
  | { type: "polygon"; points: string };

export type SenadoHotspot = {
  senadorId: string;
  shape: HotspotShape;
};

export const SENADO_IMG_ASPECT = { w: 1000, h: 563 };

export const senadoHotspots: SenadoHotspot[] = [
  { senadorId: "vigo-20", shape: { type: "circle", cx: 52.855, cy: 10.062, r: 2.675 } },
  { senadorId: "decut-41", shape: { type: "circle", cx: 45.485, cy: 10.258, r: 2.686 } },
  { senadorId: "espinola-15", shape: { type: "circle", cx: 58.245, cy: 11.625, r: 2.565 } },
  { senadorId: "arce-39", shape: { type: "circle", cx: 39.875, cy: 11.821, r: 2.653 } },
  { senadorId: "carroza-43", shape: { type: "circle", cx: 34.595, cy: 14.556, r: 2.653 } },
  { senadorId: "gadano-58", shape: { type: "circle", cx: 63.635, cy: 14.556, r: 2.62 } },
  { senadorId: "lopez-33", shape: { type: "circle", cx: 29.535, cy: 18.464, r: 2.576 } },
  { senadorId: "carambia-57", shape: { type: "circle", cx: 68.695, cy: 18.464, r: 2.532 } },
  { senadorId: "bedia-28", shape: { type: "circle", cx: 73.755, cy: 23.544, r: 2.565 } },
  { senadorId: "de-pedro-1", shape: { type: "circle", cx: 24.805, cy: 23.739, r: 2.587 } },
  { senadorId: "abad-0", shape: { type: "circle", cx: 52.525, cy: 25.107, r: 2.598 } },
  { senadorId: "terenzi-11", shape: { type: "circle", cx: 45.595, cy: 25.302, r: 2.598 } },
  { senadorId: "huala-31", shape: { type: "circle", cx: 40.645, cy: 26.474, r: 2.598 } },
  { senadorId: "fama-5", shape: { type: "circle", cx: 57.475, cy: 26.67, r: 2.598 } },
  { senadorId: "moises-29", shape: { type: "circle", cx: 36.025, cy: 29.21, r: 2.609 } },
  { senadorId: "valenzuela-16", shape: { type: "circle", cx: 61.985, cy: 29.21, r: 2.598 } },
  { senadorId: "paoltroni-26", shape: { type: "circle", cx: 77.825, cy: 29.6, r: 2.576 } },
  { senadorId: "kirchner-59", shape: { type: "circle", cx: 20.295, cy: 29.796, r: 2.587 } },
  { senadorId: "galaretto-60", shape: { type: "circle", cx: 66.385, cy: 32.726, r: 2.565 } },
  { senadorId: "andrada-3", shape: { type: "circle", cx: 31.735, cy: 32.922, r: 2.609 } },
  { senadorId: "de-oca-68", shape: { type: "circle", cx: 81.895, cy: 37.416, r: 2.664 } },
  { senadorId: "navarro-51", shape: { type: "circle", cx: 16.775, cy: 37.611, r: 2.587 } },
  { senadorId: "losada-62", shape: { type: "circle", cx: 70.455, cy: 37.611, r: 2.488 } },
  { senadorId: "mendoza-71", shape: { type: "circle", cx: 27.665, cy: 37.806, r: 2.609 } },
  { senadorId: "avila-69", shape: { type: "circle", cx: 45.595, cy: 40.151, r: 2.609 } },
  { senadorId: "kroneberger-32", shape: { type: "circle", cx: 52.855, cy: 40.346, r: 2.609 } },
  { senadorId: "cristina-9", shape: { type: "circle", cx: 40.535, cy: 42.105, r: 2.609 } },
  { senadorId: "suarez-38", shape: { type: "circle", cx: 57.695, cy: 42.3, r: 2.598 } },
  { senadorId: "schneider-8", shape: { type: "circle", cx: 74.085, cy: 43.668, r: 2.609 } },
  { senadorId: "manzur-70", shape: { type: "circle", cx: 24.255, cy: 44.059, r: 2.609 } },
  { senadorId: "godoy-7", shape: { type: "circle", cx: 85.305, cy: 45.231, r: 2.554 } },
  { senadorId: "capitanich-6", shape: { type: "circle", cx: 13.695, cy: 45.817, r: 2.598 } },
  { senadorId: "royon-50", shape: { type: "circle", cx: 36.025, cy: 45.817, r: 2.488 } },
  { senadorId: "juri-37", shape: { type: "circle", cx: 62.095, cy: 46.012, r: 2.609 } },
  { senadorId: "almeida-21", shape: { type: "circle", cx: 77.275, cy: 50.702, r: 2.609 } },
  { senadorId: "gonzales-24", shape: { type: "circle", cx: 21.175, cy: 50.897, r: 2.609 } },
  { senadorId: "rejal-35", shape: { type: "circle", cx: 31.845, cy: 51.092, r: 2.609 } },
  { senadorId: "vischi-17", shape: { type: "circle", cx: 66.275, cy: 51.288, r: 2.598 } },
  { senadorId: "bahl-22", shape: { type: "circle", cx: 10.945, cy: 54.414, r: 2.609 } },
  { senadorId: "marquez-44", shape: { type: "circle", cx: 87.835, cy: 54.414, r: 2.664 } },
  { senadorId: "salino-56", shape: { type: "circle", cx: 45.375, cy: 55.391, r: 2.697 } },
  { senadorId: "lara-40", shape: { type: "circle", cx: 53.075, cy: 55.391, r: 2.565 } },
  { senadorId: "orozco-49", shape: { type: "circle", cx: 69.795, cy: 57.931, r: 2.598 } },
  { senadorId: "marks-46", shape: { type: "circle", cx: 28.325, cy: 58.321, r: 2.73 } },
  { senadorId: "lopez-67", shape: { type: "circle", cx: 18.865, cy: 58.517, r: 2.609 } },
  { senadorId: "lynch-23", shape: { type: "circle", cx: 79.805, cy: 58.517, r: 2.609 } },
  { senadorId: "juez-19", shape: { type: "circle", cx: 58.355, cy: 58.712, r: 2.521 } },
  { senadorId: "lewandowski-61", shape: { type: "circle", cx: 40.205, cy: 58.908, r: 2.675 } },
  { senadorId: "cervi-42", shape: { type: "circle", cx: 89.705, cy: 64.183, r: 2.576 } },
  { senadorId: "neder-64", shape: { type: "circle", cx: 8.855, cy: 64.574, r: 2.609 } },
  { senadorId: "mayans-25", shape: { type: "circle", cx: 35.695, cy: 65.551, r: 2.565 } },
  { senadorId: "bullrich-12", shape: { type: "circle", cx: 62.535, cy: 65.551, r: 2.675 } },
  { senadorId: "recalde-14", shape: { type: "circle", cx: 26.235, cy: 66.332, r: 2.598 } },
  { senadorId: "guzman-48", shape: { type: "circle", cx: 72.545, cy: 66.332, r: 2.664 } },
  { senadorId: "lucero-52", shape: { type: "circle", cx: 81.455, cy: 66.918, r: 2.587 } },
  { senadorId: "linares-10", shape: { type: "circle", cx: 17.105, cy: 67.114, r: 2.609 } },
  { senadorId: "fullone-45", shape: { type: "circle", cx: 91.025, cy: 73.952, r: 2.444 } },
  { senadorId: "moreno-63", shape: { type: "circle", cx: 7.975, cy: 74.147, r: 2.609 } },
  { senadorId: "atauche-27", shape: { type: "circle", cx: 65.395, cy: 74.343, r: 2.664 } },
  { senadorId: "sagasti-36", shape: { type: "circle", cx: 33.165, cy: 74.538, r: 2.598 } },
  { senadorId: "abdala-54", shape: { type: "circle", cx: 73.975, cy: 74.929, r: 2.488 } },
  { senadorId: "soria-47", shape: { type: "circle", cx: 24.475, cy: 75.124, r: 2.576 } },
  { senadorId: "u-ac-53", shape: { type: "circle", cx: 16.225, cy: 75.515, r: 2.609 } },
  { senadorId: "arrascaeta-55", shape: { type: "circle", cx: 82.665, cy: 75.515, r: 2.587 } },
  { senadorId: "di-tullio-2", shape: { type: "circle", cx: 32.065, cy: 84.112, r: 2.609 } },
  { senadorId: "zamora-65", shape: { type: "circle", cx: 7.645, cy: 84.307, r: 2.675 } },
  { senadorId: "bensusan-30", shape: { type: "circle", cx: 15.895, cy: 84.307, r: 2.609 } },
  { senadorId: "corpacci-4", shape: { type: "circle", cx: 23.925, cy: 84.307, r: 2.609 } },
  { senadorId: "coto-66", shape: { type: "circle", cx: 66.495, cy: 84.307, r: 2.73 } },
  { senadorId: "pagotto-34", shape: { type: "circle", cx: 82.995, cy: 84.307, r: 2.609 } },
  { senadorId: "rivero-18", shape: { type: "circle", cx: 91.245, cy: 84.307, r: 2.653 } },
  { senadorId: "monteverde-13", shape: { type: "circle", cx: 74.855, cy: 84.503, r: 2.609 } },
];

export const SENADO_IMAGE_READY = true;

