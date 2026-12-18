// Transfert des animations du personnage de base (squelette Quaternius) vers un squelette Mixamo.
// Chaque os de la cible prend la rotation « mondiale » de l'os source correspondant, corrigée pour que
// les deux os pointent dans la même direction au repos (le T-pose Mixamo et le A-pose Quaternius diffèrent).
import * as THREE from 'three';

// [os Mixamo (sans préfixe), os source, enfant Mixamo pour la direction, enfant source pour la direction]
const MAP = [
  ['Hips', 'Hips', 'Spine', 'Abdomen'],
  ['Spine', 'Abdomen', 'Spine1', 'Torso'],
  ['Spine1', 'Torso', 'Neck', 'Neck'],
  ['Neck', 'Neck', 'Head', 'Head'],
  ['Head', 'Head', 'HeadTop_End', 'Head_end'],
  ['LeftShoulder', 'ShoulderL', 'LeftArm', 'UpperArmL'],
  ['LeftArm', 'UpperArmL', 'LeftForeArm', 'LowerArmL'],
  ['LeftForeArm', 'LowerArmL', 'LeftHand', 'PalmL'],
  ['LeftHand', 'PalmL', 'LeftHandMiddle1', 'FingersL'],
  ['RightShoulder', 'ShoulderR', 'RightArm', 'UpperArmR'],
  ['RightArm', 'UpperArmR', 'RightForeArm', 'LowerArmR'],
  ['RightForeArm', 'LowerArmR', 'RightHand', 'PalmR'],
  ['RightHand', 'PalmR', 'RightHandMiddle1', 'FingersR'],
  ['LeftUpLeg', 'UpperLegL', 'LeftLeg', 'LowerLegL'],
  ['LeftLeg', 'LowerLegL', 'LeftFoot', 'LowerLegL_end'],
  ['LeftFoot', 'FootL', 'LeftToeBase', 'FootL_end'],
  ['RightUpLeg', 'UpperLegR', 'RightLeg', 'LowerLegR'],
  ['RightLeg', 'LowerLegR', 'RightFoot', 'LowerLegR_end'],
  ['RightFoot', 'FootR', 'RightToeBase', 'FootR_end'],
];

const wpos = (o) => o.getWorldPosition(new THREE.Vector3());
const wquat = (o) => o.getWorldQuaternion(new THREE.Quaternion());

export function retargetClips(src, clips, tgt, opt = {}) {
  const S = {}, T = {};
  src.traverse((o) => { S[o.name] = S[o.name] || o; });
  let pre = '';
  tgt.traverse((o) => { if (o.isBone && /Hips$/.test(o.name) && !pre) pre = o.name.slice(0, -4); T[o.name] = T[o.name] || o; });
  src.updateMatrixWorld(true); tgt.updateMatrixWorld(true);
  const pairs = [];
  for (const [tn, sn, tc, sc] of MAP) {
    const tb = T[pre + tn], sb = S[sn], tcb = T[pre + tc], scb = S[sc];
    if (!tb || !sb) continue;
    const tdir = tcb ? wpos(tcb).sub(wpos(tb)).normalize() : new THREE.Vector3(0, 1, 0);
    const sdir = scb ? wpos(scb).sub(wpos(sb)).normalize() : new THREE.Vector3(0, 1, 0);
    const align = (opt.noAlign || []).includes(tn) ? new THREE.Quaternion() : new THREE.Quaternion().setFromUnitVectors(tdir, sdir);
    const off = wquat(sb).invert().multiply(align).multiply(wquat(tb)); // inv(sourceRest) · align · targetRest
    let depth = 0; for (let p = tb.parent; p; p = p.parent) depth++;
    pairs.push({ tb, sb, off, depth, rest: tb.quaternion.clone() });
  }
  pairs.sort((a, b) => a.depth - b.depth);
  const hipsT = T[pre + 'Hips'], hipsS = S.Hips;
  const restT = hipsT ? wpos(hipsT) : null, restS = hipsS ? wpos(hipsS) : null, restLocal = hipsT ? hipsT.position.clone() : null;
  // leg length ratio, to scale the bounce of the hips
  const legT = T[pre + 'LeftUpLeg'] && T[pre + 'LeftFoot'] ? wpos(T[pre + 'LeftUpLeg']).distanceTo(wpos(T[pre + 'LeftFoot'])) : 1;
  const legS = S.UpperLegL && S.FootL ? wpos(S.UpperLegL).distanceTo(wpos(S.FootL)) : 1;
  const k = legT / legS;

  const mixer = new THREE.AnimationMixer(src), out = {}, fps = opt.fps || 30;
  const q = new THREE.Quaternion(), pq = new THREE.Quaternion(), v = new THREE.Vector3();
  for (const [name, clip] of Object.entries(clips)) {
    mixer.stopAllAction(); mixer.uncacheRoot(src);
    mixer.clipAction(clip).play();
    const n = Math.max(2, Math.round(clip.duration * fps) + 1), times = new Float32Array(n);
    const vals = pairs.map(() => new Float32Array(n * 4)), hp = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = Math.min(clip.duration, i / fps); times[i] = t;
      mixer.setTime(t); src.updateMatrixWorld(true);
      for (const p of pairs) p.tb.quaternion.copy(p.rest);
      if (hipsT) hipsT.position.copy(restLocal);
      tgt.updateMatrixWorld(true);
      pairs.forEach((p, j) => {
        q.copy(wquat(p.sb)).multiply(p.off);
        p.tb.parent.getWorldQuaternion(pq);
        p.tb.quaternion.copy(pq.invert().multiply(q));
        p.tb.updateMatrixWorld(true);
        p.tb.quaternion.toArray(vals[j], i * 4);
      });
      if (hipsT) {
        v.copy(wpos(hipsS)).sub(restS).multiplyScalar(k).add(restT);
        if (opt.inPlace !== false) { v.x = restT.x; v.z = restT.z; }
        hipsT.parent.worldToLocal(v); v.toArray(hp, i * 3);
      }
    }
    const tracks = pairs.map((p, j) => new THREE.QuaternionKeyframeTrack(`${p.tb.name}.quaternion`, times, vals[j]));
    if (hipsT) tracks.push(new THREE.VectorKeyframeTrack(`${hipsT.name}.position`, times, hp));
    out[name] = new THREE.AnimationClip(name, clip.duration, tracks);
  }
  mixer.stopAllAction();
  for (const p of pairs) p.tb.quaternion.copy(p.rest);
  if (hipsT) hipsT.position.copy(restLocal);
  tgt.updateMatrixWorld(true);
  return out;
}
