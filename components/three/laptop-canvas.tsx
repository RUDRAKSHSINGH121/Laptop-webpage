"use client";

import {
  AdaptiveDpr,
  AdaptiveEvents,
  Environment,
  Float,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type LaptopCanvasProps = {
  color?: "space gray" | "black" | "silver";
  interactive?: boolean;
  viewerMode?: boolean;
  lidOpen?: boolean;
  onLidToggle?: (open: boolean) => void;
  screenOn?: boolean;
  gaming?: boolean;
  clickToToggle?: boolean;
};

type SceneQuality = "low" | "high";

const shellMaterials = {
  "space gray": "#7e8898",
  black: "#141721",
  silver: "#cfd5df"
} satisfies Record<NonNullable<LaptopCanvasProps["color"]>, string>;

function drawScreenFrame(
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  poweredOn: boolean,
  time: number,
  animated: boolean
) {
  context.clearRect(0, 0, canvas.width, canvas.height);

  const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  background.addColorStop(0, poweredOn ? "#081120" : "#020305");
  background.addColorStop(0.52, poweredOn ? "#101b39" : "#030405");
  background.addColorStop(1, poweredOn ? "#1f1037" : "#050607");
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);

  if (!poweredOn) {
    context.globalAlpha = 0.12;
    context.fillStyle = "#9db7c9";
    context.fillRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const motionTime = animated ? time : 0.6;

  context.globalAlpha = 0.14;
  for (let x = 0; x < canvas.width; x += 56) {
    context.fillStyle = x % 112 === 0 ? "#63dfff" : "#7f52ff";
    context.fillRect(x, 0, 1, canvas.height);
  }

  context.globalAlpha = 0.38;
  const orb = context.createRadialGradient(
    canvas.width * 0.24,
    canvas.height * 0.28,
    20,
    canvas.width * 0.24,
    canvas.height * 0.28,
    canvas.width * 0.24
  );
  orb.addColorStop(0, "#78f1ff");
  orb.addColorStop(0.55, "#4f89ff");
  orb.addColorStop(1, "rgba(79,137,255,0)");
  context.fillStyle = orb;
  context.beginPath();
  context.arc(canvas.width * 0.24, canvas.height * 0.28, canvas.width * 0.24, 0, Math.PI * 2);
  context.fill();

  const orb2 = context.createRadialGradient(
    canvas.width * 0.74,
    canvas.height * 0.56,
    40,
    canvas.width * 0.74,
    canvas.height * 0.56,
    canvas.width * 0.28
  );
  orb2.addColorStop(0, "#9a65ff");
  orb2.addColorStop(0.6, "rgba(154,101,255,0.6)");
  orb2.addColorStop(1, "rgba(154,101,255,0)");
  context.fillStyle = orb2;
  context.beginPath();
  context.arc(canvas.width * 0.74, canvas.height * 0.56, canvas.width * 0.28, 0, Math.PI * 2);
  context.fill();

  context.globalAlpha = 0.88;
  context.lineWidth = canvas.width * 0.013;
  context.lineCap = "round";
  const wave = context.createLinearGradient(canvas.width * 0.12, 0, canvas.width * 0.88, 0);
  wave.addColorStop(0, "#63f2ff");
  wave.addColorStop(0.5, "#ffffff");
  wave.addColorStop(1, "#8f62ff");
  context.strokeStyle = wave;
  context.beginPath();
  for (let x = canvas.width * 0.12; x <= canvas.width * 0.88; x += canvas.width * 0.018) {
    const y =
      canvas.height / 2 +
      Math.sin(x * 0.012 + motionTime * 1.6) * canvas.height * 0.11 +
      Math.cos(x * 0.024 + motionTime) * canvas.height * 0.018;
    if (x === canvas.width * 0.12) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  }
  context.stroke();

  context.globalAlpha = 0.84;
  context.fillStyle = "#eaf7ff";
  context.font = `600 ${canvas.width * 0.047}px Segoe UI`;
  context.fillText("Power Meets Performance", canvas.width * 0.095, canvas.height * 0.17);

  context.font = `500 ${canvas.width * 0.023}px Segoe UI`;
  context.fillStyle = "rgba(230,244,255,0.7)";
  context.fillText(
    "Real-time graphics | Creator mode | RTX-class showcase",
    canvas.width * 0.098,
    canvas.height * 0.245
  );

  for (let i = 0; i < 4; i += 1) {
    const width = canvas.width * (0.14 + i * 0.07);
    const height = canvas.height * (0.028 + Math.sin(motionTime * 1.5 + i) * 0.01);
    const y = canvas.height * (0.74 + i * 0.05);
    context.fillStyle = i % 2 === 0 ? "#65efff" : "#8b56ff";
    context.globalAlpha = 0.5;
    context.fillRect(canvas.width * 0.1, y, width, height);
  }
}

function ScreenDisplay({
  poweredOn,
  quality,
  animated
}: {
  poweredOn: boolean;
  quality: SceneQuality;
  animated: boolean;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = quality === "high" ? 768 : 448;
    canvas.height = quality === "high" ? 480 : 280;

    const context = canvas.getContext("2d");
    if (!context) {
      return null;
    }

    const screenTexture = new THREE.CanvasTexture(canvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = quality === "high" ? 2 : 1;

    return { canvas, context, texture: screenTexture };
  }, [quality]);

  const elapsed = useRef(0);

  useEffect(() => {
    if (!texture) {
      return;
    }

    drawScreenFrame(texture.context, texture.canvas, poweredOn, 0.6, animated && poweredOn);
    texture.texture.needsUpdate = true;
  }, [animated, poweredOn, texture]);

  useEffect(() => {
    return () => texture?.texture.dispose();
  }, [texture]);

  useFrame((state, delta) => {
    if (!texture || !animated || !poweredOn) {
      return;
    }

    elapsed.current += delta;
    const refreshStep = quality === "high" ? 1 / 16 : 1 / 8;
    if (elapsed.current < refreshStep) {
      return;
    }
    elapsed.current = 0;

    drawScreenFrame(texture.context, texture.canvas, poweredOn, state.clock.elapsedTime, true);
    texture.texture.needsUpdate = true;
  });

  return (
    <>
      <mesh position={[0, 1.12, 0.032]}>
        <planeGeometry args={[3.08, 1.92]} />
        <meshBasicMaterial toneMapped={false} map={texture?.texture ?? null} color={poweredOn ? "#ffffff" : "#0a0d10"} />
      </mesh>
      <mesh position={[0, 1.12, 0.036]}>
        <planeGeometry args={[3.12, 1.96]} />
        <meshPhysicalMaterial
          color="#8fdfff"
          emissive={poweredOn ? "#5dcfff" : "#000000"}
          emissiveIntensity={poweredOn ? (quality === "high" ? 0.36 : 0.22) : 0}
          transparent
          opacity={poweredOn ? (quality === "high" ? 0.08 : 0.04) : 0}
          roughness={0.14}
          metalness={0}
        />
      </mesh>
    </>
  );
}

function Keyboard({
  gaming,
  animated
}: {
  gaming: boolean;
  animated: boolean;
}) {
  const keyRefs = useRef<Array<THREE.Mesh | null>>([]);
  const animationClock = useRef(0);
  const keyLayout = useMemo(() => {
    const keys: Array<{ position: [number, number, number]; hue: number }> = [];

    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 11; col += 1) {
        keys.push({
          position: [-1.68 + col * 0.34, 0.132, -0.58 + row * 0.3],
          hue: (col / 11) * 0.7 + row * 0.08
        });
      }
    }

    return keys;
  }, []);

  useEffect(() => {
    keyRefs.current.forEach((mesh, index) => {
      if (!mesh) {
        return;
      }

      const material = mesh.material as THREE.MeshStandardMaterial;
      if (gaming) {
        material.emissive.setHSL(keyLayout[index].hue % 1, 0.7, 0.5);
        material.emissiveIntensity = animated ? 0.58 : 0.34;
      } else {
        material.emissive.set("#82d8ff");
        material.emissiveIntensity = 0.14;
      }
    });
  }, [animated, gaming, keyLayout]);

  useFrame((state, delta) => {
    if (!gaming || !animated) {
      return;
    }

    animationClock.current += delta;
    if (animationClock.current < 1 / 12) {
      return;
    }
    animationClock.current = 0;

    keyRefs.current.forEach((mesh, index) => {
      if (!mesh) {
        return;
      }

      const material = mesh.material as THREE.MeshStandardMaterial;
      const hue = (keyLayout[index].hue + state.clock.elapsedTime * 0.08) % 1;
      material.emissive.setHSL(hue, 0.82, 0.54);
      material.emissiveIntensity = 0.64;
    });
  });

  return (
    <group>
      {keyLayout.map((key, index) => (
        <mesh
          key={`${key.position[0]}-${key.position[2]}`}
          ref={(node) => {
            keyRefs.current[index] = node;
          }}
          position={key.position}
        >
          <boxGeometry args={[0.22, 0.03, 0.2]} />
          <meshStandardMaterial color="#0b1020" metalness={0.8} roughness={0.32} emissive="#132338" />
        </mesh>
      ))}
    </group>
  );
}

function LaptopModel({
  color = "space gray",
  interactive = true,
  viewerMode = false,
  lidOpen,
  onLidToggle,
  screenOn = true,
  gaming = false,
  clickToToggle = false,
  quality
}: LaptopCanvasProps & { quality: SceneQuality }) {
  const [internalLidOpen, setInternalLidOpen] = useState(lidOpen ?? true);
  const lidRef = useRef<THREE.Group>(null);
  const rootRef = useRef<THREE.Group>(null);
  const baseColor = shellMaterials[color];
  const resolvedLidOpen = lidOpen ?? internalLidOpen;
  const poweredOn = resolvedLidOpen && screenOn;
  const animatedDetail = viewerMode || interactive;

  useEffect(() => {
    if (lidOpen !== undefined) {
      setInternalLidOpen(lidOpen);
    }
  }, [lidOpen]);

  const toggleLid = () => {
    if (!clickToToggle) {
      return;
    }

    const next = !resolvedLidOpen;
    if (lidOpen === undefined) {
      setInternalLidOpen(next);
    }
    onLidToggle?.(next);
  };

  useFrame((_, delta) => {
    if (!lidRef.current || !rootRef.current) {
      return;
    }

    const targetLidRotation = resolvedLidOpen ? -1.82 : -0.1;
    lidRef.current.rotation.x = THREE.MathUtils.damp(lidRef.current.rotation.x, targetLidRotation, 7.5, delta);

    if (!interactive && !viewerMode) {
      rootRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <Float
      speed={viewerMode ? 1 : 1.45}
      rotationIntensity={viewerMode ? 0.05 : 0.08}
      floatIntensity={viewerMode ? 0.18 : 0.24}
    >
      <group ref={rootRef} position={[0, -0.22, 0]}>
        <mesh
          rotation-x={-Math.PI / 2}
          position={[0, -1.08, 0]}
          receiveShadow={quality === "high"}
          onClick={(event) => {
            event.stopPropagation();
            toggleLid();
          }}
        >
          <planeGeometry args={[13, 13]} />
          {quality === "high" ? (
            <MeshReflectorMaterial
              blur={[96, 28]}
              resolution={256}
              mixBlur={0.75}
              mixStrength={12}
              roughness={1}
              depthScale={0.16}
              minDepthThreshold={0.75}
              maxDepthThreshold={1.18}
              color="#080b15"
              metalness={0.42}
            />
          ) : (
            <meshStandardMaterial color="#070a12" roughness={0.94} metalness={0.15} />
          )}
        </mesh>

        <group position={[0, 0, 0]}>
          <mesh castShadow={quality === "high"} receiveShadow={quality === "high"}>
            <boxGeometry args={[3.7, 0.14, 2.52]} />
            <meshPhysicalMaterial
              color={baseColor}
              metalness={0.92}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={quality === "high" ? 0.16 : 0.22}
            />
          </mesh>

          <mesh position={[0, 0.1, 0.38]} receiveShadow={quality === "high"}>
            <boxGeometry args={[1.36, 0.02, 0.86]} />
            <meshStandardMaterial color="#aeb7c8" metalness={0.25} roughness={0.78} />
          </mesh>

          <mesh position={[0, 0.1, -0.9]}>
            <boxGeometry args={[3.18, 0.018, 0.22]} />
            <meshStandardMaterial color="#0a0d17" metalness={0.2} roughness={0.9} />
          </mesh>

          <mesh position={[-1.54, 0.11, -0.02]}>
            <boxGeometry args={[0.18, 0.016, 1.22]} />
            <meshStandardMaterial color="#1b2338" metalness={0.55} roughness={0.5} />
          </mesh>
          <mesh position={[1.54, 0.11, -0.02]}>
            <boxGeometry args={[0.18, 0.016, 1.22]} />
            <meshStandardMaterial color="#1b2338" metalness={0.55} roughness={0.5} />
          </mesh>

          <Keyboard gaming={gaming} animated={animatedDetail && quality === "high"} />

          <group
            ref={lidRef}
            position={[0, 0.07, -1.23]}
            onClick={(event) => {
              event.stopPropagation();
              toggleLid();
            }}
          >
            <mesh position={[0, 1.12, -0.04]} castShadow={quality === "high"} receiveShadow={quality === "high"}>
              <boxGeometry args={[3.54, 2.28, 0.08]} />
              <meshPhysicalMaterial
                color={baseColor}
                metalness={0.95}
                roughness={0.16}
                clearcoat={1}
                clearcoatRoughness={quality === "high" ? 0.14 : 0.2}
              />
            </mesh>

            <mesh position={[0, 1.12, 0]}>
              <boxGeometry args={[3.26, 2.04, 0.03]} />
              <meshStandardMaterial color="#04070c" roughness={0.95} metalness={0.05} />
            </mesh>

            <ScreenDisplay poweredOn={poweredOn} quality={quality} animated={animatedDetail} />
          </group>
        </group>
      </group>
    </Float>
  );
}

export function LaptopCanvas(props: LaptopCanvasProps) {
  const quality: SceneQuality = props.viewerMode ? "high" : "low";

  return (
    <Canvas
      shadows={quality === "high"}
      dpr={quality === "high" ? [0.9, 1.2] : [0.85, 1]}
      performance={{ min: 0.6 }}
      camera={{
        position: props.viewerMode ? [4.8, 2.4, 5.8] : [5.8, 2.8, 6.4],
        fov: props.viewerMode ? 33 : 38
      }}
      gl={{
        antialias: quality === "high",
        alpha: true,
        powerPreference: "high-performance"
      }}
    >
      <AdaptiveDpr pixelated={quality === "low"} />
      <AdaptiveEvents />
      <color attach="background" args={["#050816"]} />
      <fog attach="fog" args={["#050816", 8, 18]} />

      <ambientLight intensity={0.28} />
      <spotLight
        castShadow={quality === "high"}
        position={[4.2, 7.2, 4.8]}
        intensity={quality === "high" ? 44 : 28}
        angle={0.42}
        penumbra={1}
        color="#d8edff"
        shadow-mapSize-width={quality === "high" ? 512 : 256}
        shadow-mapSize-height={quality === "high" ? 512 : 256}
      />
      <pointLight position={[-5, 2.6, -4]} intensity={quality === "high" ? 9 : 6} color="#67dcff" />
      <pointLight position={[4.5, 1.8, -5]} intensity={quality === "high" ? 7 : 4.5} color="#8d4dff" />

      <Environment resolution={quality === "high" ? 64 : 32}>
        <Lightformer intensity={quality === "high" ? 2.2 : 1.6} rotation-x={Math.PI / 2} position={[0, 5, -2]} scale={[10, 10, 1]} />
        <Lightformer intensity={quality === "high" ? 1.35 : 0.9} position={[-4, 1, 2]} scale={[6, 2, 1]} color="#63dfff" />
        <Lightformer intensity={quality === "high" ? 1.15 : 0.8} position={[4, 1.5, 1]} scale={[5, 2, 1]} color="#9b63ff" />
        <Lightformer intensity={quality === "high" ? 1 : 0.7} position={[0, 0.8, 5]} scale={[7, 2, 1]} color="#ffffff" />
      </Environment>

      <LaptopModel {...props} quality={quality} />

      <OrbitControls
        enablePan={false}
        enableRotate={props.interactive || !!props.viewerMode}
        enableZoom={props.interactive || !!props.viewerMode}
        enableDamping
        dampingFactor={0.08}
        minDistance={4.1}
        maxDistance={8.2}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.75}
        autoRotate={!props.interactive && !props.viewerMode}
        autoRotateSpeed={1}
      />
    </Canvas>
  );
}
