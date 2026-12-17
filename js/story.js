// L'histoire complète de SEDDIK GLADIATOR : chapitres, résumé et progression.
// Prologue : il y a huit ans, Seddik « le Gladiateur », champion de lutte du Sahel, a perdu sa licence
// après une bagarre au port. Il a quitté Gabès. Il revient aujourd'hui.
export const CHAPTERS = [
  { n: 1, title: 'Le retour à Gabès', sub: 'Seddik descend du louage, après des années loin du quartier.', missions: ['brik', 'louage', 'cavale'] },
  { n: 2, title: 'La route des gouvernorats', sub: 'Prends le louage, livre la spécialité de 3 gouvernorats, puis reviens à Gabès.', missions: [] },
  { n: 3, title: 'La vérité sur Mansour', sub: 'Hédi a une piste. Suis-la sans te faire voir.', missions: ['filature', 'course', 'verite'] },
  { n: 4, title: 'Les Berges', sub: 'Derrière Mansour, un homme en costume : Si Ridha Belkhodja.', missions: ['chantier', 'live', 'ouvriers'] },
  { n: 5, title: 'Le Colisée', sub: 'Il y a huit ans, on a volé au Gladiateur son dernier combat.', missions: ['rallye', 'arene'] },
  { n: 6, title: 'Le jour du jasmin', sub: 'Belkhodja s’enfuit. Gabès retient son souffle.', missions: ['jasmin'] },
];
export const CAST = [
  ['Seddik « le Gladiateur »', 'Ancien champion de lutte, revenu à Gabès après huit ans d’exil.'],
  ['Zohra', 'La marchande de briks du Souk Jara, la mère du quartier.'],
  ['Hédi', 'Le patron du Café El Bahja. Il voit tout, il entend tout.'],
  ['Lamine', 'Le cousin mécanicien. Le garage est toujours ouvert.'],
  ['Moncef', 'Le chef de la station louage. Il connaît toutes les routes du pays.'],
  ['Yasmine', 'La nièce de Zohra, journaliste. Sa page « Gabès Live » fait trembler les puissants.'],
  ['El Hadj Mansour', 'Le prêteur qui a pris La Rouge, la voiture du père de Seddik.'],
  ['Si Ridha Belkhodja', 'Le promoteur des tours des Berges. Il rêve d’une marina de luxe à la place du quartier.'],
  ['Hamza « le Tank »', 'L’ancien rival de Seddik sur les tapis de lutte.'],
];

export function storyState(save) {
  const d = save.done || {}, loc = Object.keys(save.local || {}).filter((k) => k !== 'gabes').length;
  if (d.jasmin) return { n: 7, label: 'Histoire terminée · explore les 24 gouvernorats', pct: 1 };
  let ch = CHAPTERS[0];
  if (d.cavale) ch = loc >= 3 ? CHAPTERS[2] : CHAPTERS[1];
  if (d.verite) ch = CHAPTERS[3];
  if (d.ouvriers) ch = CHAPTERS[4];
  if (d.arene) ch = CHAPTERS[5];
  const all = CHAPTERS.flatMap((c) => c.missions), done = all.filter((k) => d[k]).length + Math.min(3, loc);
  return { n: ch.n, title: ch.title, label: `Chapitre ${ch.n} : ${ch.title}`, pct: done / (all.length + 3) };
}
