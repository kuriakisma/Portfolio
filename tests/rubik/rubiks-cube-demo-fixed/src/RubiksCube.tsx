import { useEffect, useRef } from "react";
import * as THREE from "three";

type Face = "U" | "D" | "R" | "L" | "F" | "B";
type Move = { face: Face; turns: 1 | -1 };

const STEP_MS = 2000; // One complete 90-degree face turn takes two seconds.
const SCRAMBLE_LENGTH = 10;
const CUBIE_SIZE = 0.94;
const SPACING = 1.02;

const FACE_INFO: Record<Face, { axis: "x" | "y" | "z"; layer: number; angle: number }> = {
  U: { axis: "y", layer: 1, angle: -Math.PI / 2 },
  D: { axis: "y", layer: -1, angle: Math.PI / 2 },
  R: { axis: "x", layer: 1, angle: -Math.PI / 2 },
  L: { axis: "x", layer: -1, angle: Math.PI / 2 },
  F: { axis: "z", layer: 1, angle: -Math.PI / 2 },
  B: { axis: "z", layer: -1, angle: Math.PI / 2 },
};

const PLASTIC = new THREE.Color("#17191c");
const FACE_COLORS = {
  right: new THREE.Color("#c9272c"),
  left: new THREE.Color("#ed7628"),
  top: new THREE.Color("#f4f1e8"),
  bottom: new THREE.Color("#e9c92e"),
  front: new THREE.Color("#23864b"),
  back: new THREE.Color("#2459b5"),
};

function makeCubie(
  x: number,
  y: number,
  z: number,
  baseGeometry: THREE.BoxGeometry,
  material: THREE.MeshStandardMaterial,
): THREE.Group {
  const group = new THREE.Group();
  group.position.set(x * SPACING, y * SPACING, z * SPACING);

  // Each cubie has one draw call: face colours are vertex colours, not six materials.
  const geometry = baseGeometry.clone();
  geometry.clearGroups();
  const normals = geometry.getAttribute("normal");
  const colors: number[] = [];
  const colorForNormal = (nx: number, ny: number, nz: number) => {
    if (nx > 0.5 && x === 1) return FACE_COLORS.right;
    if (nx < -0.5 && x === -1) return FACE_COLORS.left;
    if (ny > 0.5 && y === 1) return FACE_COLORS.top;
    if (ny < -0.5 && y === -1) return FACE_COLORS.bottom;
    if (nz > 0.5 && z === 1) return FACE_COLORS.front;
    if (nz < -0.5 && z === -1) return FACE_COLORS.back;
    return PLASTIC;
  };

  for (let i = 0; i < normals.count; i++) {
    const color = colorForNormal(normals.getX(i), normals.getY(i), normals.getZ(i));
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  const mesh = new THREE.Mesh(geometry, material);
  group.add(mesh);
  return group;
}

function randomScramble(length: number): Move[] {
  const faces = Object.keys(FACE_INFO) as Face[];
  const result: Move[] = [];
  let previous: Face | undefined;

  while (result.length < length) {
    const face = faces[Math.floor(Math.random() * faces.length)];
    if (face === previous) continue;
    result.push({ face, turns: Math.random() < 0.5 ? 1 : -1 });
    previous = face;
  }
  return result;
}

function inverseMoves(moves: Move[]): Move[] {
  return [...moves].reverse().map((move) => ({
    face: move.face,
    turns: move.turns === 1 ? -1 : 1,
  }));
}

export default function RubiksCube() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2.65, 2.65, 2.65, -2.65, 0.1, 50);
    camera.position.set(6, 5.2, 7);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 320);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 2.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const cubeRoot = new THREE.Group();
    scene.add(cubeRoot);

    const cubies: THREE.Group[] = [];
    const sharedCubieGeometry = new THREE.BoxGeometry(CUBIE_SIZE, CUBIE_SIZE, CUBIE_SIZE);
    const cubeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.76,
      metalness: 0,
    });
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const cubie = makeCubie(x, y, z, sharedCubieGeometry, cubeMaterial);
          cubies.push(cubie);
          cubeRoot.add(cubie);
        }
      }
    }

    const render = () => renderer.render(scene, camera);
    render();

    let disposed = false;
    let animationFrame = 0;
    let currentMove: Move | null = null;
    let moveStartedAt = 0;
    let sequence: Move[] = [];
    let sequenceIndex = 0;
    let phase: "solve" | "scramble" = "solve";
    let nextMoveAt = performance.now() + 450;
    let activePivot: THREE.Group | null = null;
    let activeCubies: THREE.Group[] = [];
    let activeAxis: "x" | "y" | "z" = "x";
    let activeAngle = 0;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pageVisible = !document.hidden;

    function snapCubieTransform(cubie: THREE.Group) {
      // Keep every cubie exactly on the 3×3×3 lattice.
      cubie.position.set(
        Math.round(cubie.position.x / SPACING) * SPACING,
        Math.round(cubie.position.y / SPACING) * SPACING,
        Math.round(cubie.position.z / SPACING) * SPACING,
      );

      // A legal Rubik's Cube turn can only leave a cubie in one of 24
      // axis-aligned orientations. Snap the rotation matrix to that lattice
      // so floating-point error cannot gradually twist stickers off-axis.
      const matrix = new THREE.Matrix4().makeRotationFromQuaternion(cubie.quaternion);
      const e = matrix.elements;
      for (const index of [0, 1, 2, 4, 5, 6, 8, 9, 10]) {
        e[index] = Math.round(e[index]);
      }
      matrix.setPosition(0, 0, 0);
      cubie.quaternion.setFromRotationMatrix(matrix).normalize();
    }

    function applyMoveImmediately(move: Move) {
      const info = FACE_INFO[move.face];
      const pivot = new THREE.Group();
      cubeRoot.add(pivot);
      cubeRoot.updateMatrixWorld(true);

      const selected = cubies.filter((cubie) => {
        const coordinate = cubie.position[info.axis];
        return Math.abs(coordinate - info.layer * SPACING) < 0.08;
      });

      // Attach preserves the complete world transform of each cubie.
      // Rotate the layer once, then attach it back. Do NOT rotate its grid
      // position manually afterwards: that would rotate positions twice
      // while sticker orientation only rotates once.
      selected.forEach((cubie) => pivot.attach(cubie));
      pivot.rotation[info.axis] = info.angle * move.turns;
      pivot.updateMatrixWorld(true);
      selected.forEach((cubie) => cubeRoot.attach(cubie));
      cubeRoot.remove(pivot);

      selected.forEach(snapCubieTransform);
    }

    const beginMove = (move: Move, now: number) => {
      const info = FACE_INFO[move.face];
      activeAxis = info.axis;
      activeAngle = info.angle * move.turns;
      activePivot = new THREE.Group();
      cubeRoot.add(activePivot);
      activeCubies = cubies.filter((cubie) => {
        const coordinate = cubie.position[info.axis];
        return Math.abs(coordinate - info.layer * SPACING) < 0.08;
      });
      activeCubies.forEach((cubie) => activePivot!.attach(cubie));
      currentMove = move;
      moveStartedAt = now;
    };

    const finishMove = () => {
      if (!activePivot || !currentMove) return;
      activePivot.updateMatrixWorld(true);
      activeCubies.forEach((cubie) => cubeRoot.attach(cubie));
      cubeRoot.remove(activePivot);

      // Snap both position and orientation after every completed quarter-turn.
      activeCubies.forEach(snapCubieTransform);

      activePivot = null;
      activeCubies = [];
      currentMove = null;
      sequenceIndex++;

      if (sequenceIndex >= sequence.length) {
        if (phase === "solve") {
          phase = "scramble";
          sequence = sequence.length ? inverseMoves(sequence) : randomScramble(SCRAMBLE_LENGTH);
        } else {
          phase = "solve";
          sequence = inverseMoves(sequence);
        }
        sequenceIndex = 0;
      }
    };

    // Apply the initial scramble through the same move machinery before first visible frame.
    // Rebuild from solved state, then apply a scramble once, keeping the inverse for solving.
    const initialScramble = randomScramble(SCRAMBLE_LENGTH);
    for (const move of initialScramble) applyMoveImmediately(move);
    sequence = inverseMoves(initialScramble);
    sequenceIndex = 0;
    phase = "solve";
    nextMoveAt = performance.now() + 500;
    render(); // Show the scrambled state as the first visible frame.

    const animate = (now: number) => {
      if (disposed || !pageVisible) return;

      if (currentMove && activePivot) {
        const progress = Math.min(1, (now - moveStartedAt) / STEP_MS);
        // Smoothstep: gentle start and stop, with a complete 90° turn in 2 seconds.
        const eased = progress * progress * (3 - 2 * progress);
        activePivot.rotation[activeAxis] = activeAngle * eased;
        if (progress >= 1) finishMove();
        render();
      } else if (!reducedMotion && now >= nextMoveAt) {
        if (sequenceIndex >= sequence.length) {
          if (phase === "solve") {
            phase = "scramble";
            sequence = inverseMoves(sequence);
          } else {
            phase = "solve";
            sequence = inverseMoves(sequence);
          }
          sequenceIndex = 0;
        }
        beginMove(sequence[sequenceIndex], now);
        render();
      }

      if (currentMove || now < nextMoveAt || !reducedMotion) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        render();
      }
    };

    const startAnimation = () => {
      cancelAnimationFrame(animationFrame);
      if (reducedMotion || !pageVisible) {
        render();
        return;
      }
      animationFrame = requestAnimationFrame(animate);
    };

    const resizeObserver = new ResizeObserver(() => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      const viewHeight = 5.3;
      camera.left = (-viewHeight * aspect) / 2;
      camera.right = (viewHeight * aspect) / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();
      render();
    });
    resizeObserver.observe(host);

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startAnimation();
      else cancelAnimationFrame(animationFrame);
    };
    const onMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) cancelAnimationFrame(animationFrame);
      else startAnimation();
    };

    document.addEventListener("visibilitychange", onVisibility);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", onMotionPreference);

    // Reduced-motion users get a static scrambled cube.
    if (!reducedMotion) startAnimation();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionPreference);
      cubies.forEach((cubie) => {
        const mesh = cubie.children[0] as THREE.Mesh;
        mesh.geometry.dispose();
      });
      sharedCubieGeometry.dispose();
      cubeMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="rubiks-cube" aria-label="Animated Rubik's Cube" role="img" />;
}