import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const UNIT_LENGTH = 6.4;

// A split-AC indoor unit, extruded from its side profile.
export function createUnit() {
  const unit = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.42, metalness: 0 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0b0b3b, roughness: 0.7 });
  const seam = new THREE.MeshBasicMaterial({ color: 0x7f97d4 });

  const side = new THREE.Shape();
  side.moveTo(0, -0.82);
  side.lineTo(0, 0.9);
  side.lineTo(0.85, 0.9);
  side.quadraticCurveTo(1.22, 0.9, 1.25, 0.55);
  side.lineTo(1.3, -0.22);
  side.quadraticCurveTo(1.3, -0.5, 1.08, -0.66);
  side.quadraticCurveTo(0.86, -0.82, 0.6, -0.82);
  side.closePath();
  const bevel = 0.09;
  const body = new THREE.ExtrudeGeometry(side, {
    depth: UNIT_LENGTH - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 8, curveSegments: 24,
  });
  body.rotateY(-Math.PI / 2);
  body.translate(UNIT_LENGTH / 2 - bevel, 0, 0);
  unit.add(new THREE.Mesh(body, shell));

  const line = new THREE.Mesh(new THREE.BoxGeometry(UNIT_LENGTH - 0.02, 0.026, 0.02), seam);
  line.position.set(0, -0.2, 1.386);
  unit.add(line);

  const vent = new THREE.Mesh(new RoundedBoxGeometry(5.5, 0.44, 0.12, 4, 0.05), dark);
  vent.position.set(-0.05, -0.69, 1.145);
  vent.rotation.x = 0.82;
  unit.add(vent);

  const louver = new THREE.Group();
  louver.position.set(-0.05, -0.9, 0.98);
  const blade = new THREE.Mesh(new RoundedBoxGeometry(5.42, 0.045, 0.4, 4, 0.02), shell);
  blade.position.z = 0.22;
  louver.add(blade);
  unit.add(louver);

  // Room temperature readout on the front panel.
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const readout = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.42), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  readout.position.set(1.35, 0.24, 1.385);
  readout.rotation.x = -0.065;
  unit.add(readout);

  function setTemp(value, color) {
    g.clearRect(0, 0, 256, 128);
    g.fillStyle = "#020024";
    g.beginPath(); g.roundRect(0, 0, 256, 128, 26); g.fill();
    g.fillStyle = color;
    g.font = "600 92px 'Mona Sans Variable', sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(`${value}°`, 140, 70);
    tex.needsUpdate = true;
  }

  const s = document.createElement("canvas");
  s.width = s.height = 128;
  const sg = s.getContext("2d");
  const grad = sg.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(2,0,36,.62)"); grad.addColorStop(0.55, "rgba(2,0,36,.28)"); grad.addColorStop(1, "rgba(2,0,36,0)");
  sg.fillStyle = grad; sg.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(s);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.3), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.position.set(-0.2, -0.8, -0.12);
  unit.add(shadow);

  return {
    unit, louver, setTemp,
    dispose() {
      unit.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      tex.dispose(); shadowTex.dispose();
    },
  };
}
