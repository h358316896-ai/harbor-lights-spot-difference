// scenes.js — the scene registry: six pictures, in play order, easiest
// first. Each entry bundles its painter, its difference table (click targets
// in panel coordinates) and its countdown budget, so the game engine never
// needs to know which scene it is running.

import { paintHarbor, HARBOR_DIFFERENCES } from './paint-harbor.js';
import { paintTeahouse, TEAHOUSE_DIFFERENCES } from './paint-teahouse.js';
import { paintMarket, MARKET_DIFFERENCES } from './paint-market.js';
import { paintBookshop, BOOKSHOP_DIFFERENCES } from './paint-bookshop.js';
import { paintBalloons, BALLOONS_DIFFERENCES } from './paint-balloons.js';
import { paintAquarium, AQUARIUM_DIFFERENCES } from './paint-aquarium.js';

export const SCENES = [
  {
    id: 'harbor',
    title: 'Harbor at Dusk',
    subtitle: 'Warm-up: ten changes around the lighthouse bay.',
    timeLimit: 240,
    paint: paintHarbor,
    differences: HARBOR_DIFFERENCES,
  },
  {
    id: 'teahouse',
    title: 'Mountain Teahouse',
    subtitle: 'Ten changes hidden in mist, tea rows and koi.',
    timeLimit: 240,
    paint: paintTeahouse,
    differences: TEAHOUSE_DIFFERENCES,
  },
  {
    id: 'market',
    title: 'Night Market',
    subtitle: 'Ten changes under the lantern strings.',
    timeLimit: 210,
    paint: paintMarket,
    differences: MARKET_DIFFERENCES,
  },
  {
    id: 'bookshop',
    title: 'Rainy Bookshop Street',
    subtitle: 'Ten subtler changes in the rain and lamplight.',
    timeLimit: 210,
    paint: paintBookshop,
    differences: BOOKSHOP_DIFFERENCES,
  },
  {
    id: 'balloons',
    title: 'Balloon Festival at Dawn',
    subtitle: 'Eleven small changes over the festival fields.',
    timeLimit: 180,
    paint: paintBalloons,
    differences: BALLOONS_DIFFERENCES,
  },
  {
    id: 'aquarium',
    title: 'Coral Reef Aquarium',
    subtitle: 'The deep finale: ten shade-shift changes in the reef gloom.',
    timeLimit: 360,
    paint: paintAquarium,
    differences: AQUARIUM_DIFFERENCES,
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);
