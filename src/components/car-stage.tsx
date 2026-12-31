import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import carModel from "@/assets/models/bmw-m4.glb.asset.json";
import { bmwReveal, type DrivePose } from "@/lib/drive-path";

/** Feel of the car's motion: higher follows the scroll more tightly. */
const FOLLOW = 5;
const STEER = 3.2;
const PITCH = 0.2;
const NEON = "#39ff14";

type StageProps = { getPose: () => DrivePose; still: boolean };

/** The model scaled to one unit of length, centred, wheels on y = 0, nose toward +x. */
function useCar() {
  const { scene } = useGLTF(carModel.url);
  return useMemo(() => {
    const car = scene.clone(true);
    car.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.castShadow = true;
      const source = node.material as THREE.MeshStandardMaterial;
      if (source.name.includes("Glass")) {
        node.material = new THREE.MeshStandardMaterial({
          color: "#07120d",
          metalness: 1,
          roughness: 0.06,
          transparent: true,
          opacity: 0.6,
          envMapIntensity: 1.6,
        });
        return;
      }
      const paint = source.clone();
      paint.envMapIntensity = 1.5;
      if (source.name.includes("Body")) {
        paint.color.set("#353b40");
        paint.metalness = 0.85;
        paint.roughness = 0.24;
      }
      if (paint instanceof THREE.MeshPhysicalMaterial) paint.transmission = 0;
      node.material = paint;
    });
    const holder = new THREE.Group();
    holder.add(car);
    const box = new THREE.Box3().setFromObject(car);
    const size = box.getSize(new THREE.Vector3());
    if (size.z > size.x) {
      car.rotation.y = Math.PI / 2;
      box.setFromObject(holder);
      box.getSize(size);
    }
    const centre = box.getCenter(new THREE.Vector3());
    car.position.x -= centre.x;
    car.position.z -= centre.z;
    car.position.y -= box.min.y;
    holder.scale.setScalar(1 / Math.max(size.x, 0.0001));
    return holder;
  }, [scene]);
}

function useGlowTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext("2d");
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 8, 128, 128, 128);
      gradient.addColorStop(0, "rgba(255,255,255,0.9)");
      gradient.addColorStop(0.35, "rgba(255,255,255,0.35)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function Car({ getPose, still, onReady }: StageProps & { onReady: () => void }) {
  const car = useCar();
  const glow = useGlowTexture();
  const rig = useRef<THREE.Group>(null);
  const steer = useRef<THREE.Group>(null);
  const placed = useRef(false);
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const stage = useMemo(() => gl.domElement.closest<HTMLElement>(".car-stage"), [gl]);
  const photograph = useMemo(() => document.querySelector<HTMLElement>("[data-testid='bmw-original']"), []);

  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [invalidate]);

  useLayoutEffect(() => () => glow.dispose(), [glow]);

  useFrame((state, rawDelta) => {
    const group = rig.current;
    const turner = steer.current;
    if (!group || !turner) return;
    const delta = Math.min(rawDelta, 0.05);
    const pose = getPose();
    const { viewport, size, clock } = state;
    const unit = viewport.width / size.width;
    const idle = still ? 0 : 1 - pose.blend;
    const time = clock.elapsedTime;
    const x = (pose.x - size.width / 2) * unit;
    const y = (size.height / 2 - pose.y) * unit + Math.sin(time * 1.3) * 0.012 * idle;
    const scale = pose.length * unit;
    const sway = Math.sin(time * 0.55) * 0.16 * idle;
    const yaw = (pose.heading === 1 ? Math.PI * 2 - pose.turn : Math.PI + pose.turn) + sway;
    const snap = !placed.current || still;
    const follow = snap ? 1 : 1 - Math.exp(-FOLLOW * delta);
    const steering = snap ? 1 : 1 - Math.exp(-STEER * delta);
    group.position.x += (x - group.position.x) * follow;
    group.position.y += (y - group.position.y) * follow;
    group.scale.setScalar(group.scale.x + (scale - group.scale.x) * follow);
    turner.rotation.y += (yaw - turner.rotation.y) * steering;
    const opacity = Number(stage?.style.opacity || 0);
    const reveal = bmwReveal(pose.blend, still);
    const targetOpacity = pose.opacity * reveal;
    const nextOpacity = snap ? targetOpacity : opacity + (targetOpacity - opacity) * follow;
    if (stage) {
      stage.style.opacity = nextOpacity.toFixed(3);
      stage.dataset["bmwReveal"] = reveal.toFixed(3);
    }
    if (photograph) photograph.style.opacity = (1 - reveal).toFixed(3);
    if (!placed.current) {
      placed.current = true;
      onReady();
    }
    const moving =
      Math.abs(x - group.position.x) > 0.002 ||
      Math.abs(y - group.position.y) > 0.002 ||
      Math.abs(scale - group.scale.x) > 0.002 ||
      Math.abs(yaw - turner.rotation.y) > 0.002 ||
      Math.abs(targetOpacity - nextOpacity) > 0.01;
    if (!still && (moving || idle > 0.01)) invalidate();
  });

  return (
    <group ref={rig} rotation-x={PITCH} scale={0.001}>
      <group ref={steer}>
        <primitive object={car} />
        <mesh rotation-x={-Math.PI / 2} position-y={-0.003} receiveShadow>
          <planeGeometry args={[1.6, 0.85]} />
          <shadowMaterial transparent opacity={0.3} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.004} scale={[1.55, 0.95, 1]}>
          <planeGeometry />
          <meshBasicMaterial
            map={glow}
            color={NEON}
            transparent
            opacity={0.55}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function CarStage({ getPose, still }: StageProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  return (
    <div
      className="car-stage"
      style={{ opacity: 0 }}
      aria-hidden="true"
      data-testid="car-stage"
      ref={wrapper}
    >
      <Canvas
        shadows
        frameloop="demand"
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 22, position: [0, 0, 12], near: 1, far: 30 }}
      >
        <directionalLight position={[3, 6, 5]} intensity={1.6} castShadow
          shadow-mapSize={[1024, 1024]} shadow-normalBias={0.025}
          shadow-camera-left={-8} shadow-camera-right={8}
          shadow-camera-top={8} shadow-camera-bottom={-8} />
        <directionalLight position={[-5, 2, -3]} intensity={0.7} color={NEON} />
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#050606"]} />
          <Lightformer
            form="rect"
            intensity={5}
            position={[0, 6, 0]}
            rotation-x={Math.PI / 2}
            scale={[10, 3, 1]}
          />
          <Lightformer form="rect" intensity={3} position={[0, 2, 7]} scale={[9, 1.2, 1]} />
          <Lightformer
            form="rect"
            intensity={2.2}
            color={NEON}
            position={[-7, 1, -2]}
            rotation-y={Math.PI / 2}
            scale={[8, 0.7, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color={NEON}
            position={[7, 1, -2]}
            rotation-y={-Math.PI / 2}
            scale={[8, 0.7, 1]}
          />
          <Lightformer form="ring" intensity={2.5} position={[0, 3, -8]} scale={5} />
        </Environment>
        <Suspense fallback={null}>
          <Car
            getPose={getPose}
            still={still}
            onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")}
          />
        </Suspense>
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={1} intensity={0.15} mipmapBlur />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

useGLTF.preload(carModel.url);
