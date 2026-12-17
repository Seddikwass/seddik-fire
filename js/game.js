// Shared game state
export const G = {
  time: 0, paused: true, started: false, quality: 'high',
  save: null, vehicles: [], maxAniso: 4,
};
const KEY = 'seddik-gladiator-save-v1';
export function loadSave() {
  const def = { money: 20, done: {}, jasmins: [], best: {}, ville: 'zarga', visited: {}, local: {} };
  try { G.save = Object.assign(def, JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { G.save = def; }
  // Gabès est la ville de Seddik : sa spécialité compte dès la première livraison de briks
  if (G.save.done && G.save.done.brik) { G.save.local = G.save.local || {}; G.save.local.gabes = true; }
  G.save.visited = G.save.visited || {}; G.save.visited.gabes = true;
}
export function writeSave() { try { localStorage.setItem(KEY, JSON.stringify(G.save)); } catch (e) { /* private mode */ } }
export function addMoney(n) {
  G.save.money = Math.max(0, Math.round(G.save.money + n));
  writeSave();
  if (G.hud) G.hud.moneyChange(n);
}
