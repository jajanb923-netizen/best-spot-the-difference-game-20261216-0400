// scene-registry.js — the four scenes in play order, easiest first.
// Each scene painter draws a 600x500 panel; differences carry their centre,
// click radius and a plain-words label shown when found.

import { workshopScene } from './scene-workshop.js';
import { harborScene } from './scene-harbor.js';
import { observatoryScene } from './scene-observatory.js';
import { marketScene } from './scene-market.js';

export const SCENES = [workshopScene, harborScene, observatoryScene, marketScene];

export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 500;

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || SCENES[0];
}
