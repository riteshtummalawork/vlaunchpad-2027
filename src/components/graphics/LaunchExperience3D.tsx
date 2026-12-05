import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobileViewport, useIsTouchDevice, useReducedMotionPreference } from '@/hooks/useMediaQuery';
import { useWebGLAvailable } from '@/hooks/useWebGLAvailable';

interface SceneProps {
  isMobile: boolean;
  isTouch: boolean;
}

/**
 * Neat architectural launchpad trajectory representing a founder's ascent:
 * concentric launch rings, an upward parabolic trajectory curve, and rising beacon nodes.
 */
function EntrepreneurLaunchTrajectory({ isMobile, isTouch }: SceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  const trajectoryCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -1.05, 0.2),
      new THREE.Vector3(-0.45, -0.35, 0.35),
      new THREE.Vector3(0.35, 0.45, 0.1),
      new THREE.Vector3(1.25, 1.35, -0.25),
    ]);
  }, []);

  const tubeGeometry = useMemo(
    () => new THREE.TubeGeometry(trajectoryCurve, isMobile ? 32 : 64, 0.024, 8, false),
    [trajectoryCurve, isMobile]
  );

  const sparkPositions = useMemo(() => {
    const count = isMobile ? 28 : 64;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const pt = trajectoryCurve.getPoint(t);
      const spread = (1 - t) * 0.45 + 0.08;
      arr[i * 3] = pt.x + Math.sin(i * 2.3) * spread;
      arr[i * 3 + 1] = pt.y + Math.cos(i * 1.7) * spread * 0.5;
      arr[i * 3 + 2] = pt.z + Math.sin(i * 3.1) * spread;
    }
    return arr;
  }, [trajectoryCurve, isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rigRef.current) {
      if (!isTouch && !isMobile) {
        const targetY = state.pointer.x * 0.14;
        const targetX = -state.pointer.y * 0.08;
        rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, 0.05);
        rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, 0.05);
      } else {
        rigRef.current.rotation.y = Math.sin(t * 0.35) * 0.12;
      }
    }

    if (pulseRingRef.current) {
      pulseRingRef.current.rotation.z += dt * 0.18;
    }

    if (beaconRef.current) {
      const progress = (t * 0.22) % 1;
      const pos = trajectoryCurve.getPoint(progress);
      beaconRef.current.position.copy(pos);
    }
  });

  return (
    <group ref={rigRef} position={[0, -0.05, 0]}>
      {/* Base Launchpad Rings (Horizontal Horizon) */}
      <mesh rotation={[-Math.PI / 2.25, 0, 0]} position={[0, -0.95, 0]}>
        <ringGeometry args={[1.15, 1.18, isMobile ? 48 : 80]} />
        <meshBasicMaterial color="#f5f2eb" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={pulseRingRef} rotation={[-Math.PI / 2.25, 0, 0]} position={[0, -0.95, 0]}>
        <ringGeometry args={[1.65, 1.68, isMobile ? 48 : 80]} />
        <meshBasicMaterial color="#c8102e" transparent opacity={0.48} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2.25, 0, 0]} position={[0, -0.95, 0]}>
        <ringGeometry args={[0.62, 0.65, isMobile ? 36 : 64]} />
        <meshBasicMaterial color="#d89a3c" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Ascending Venture Trajectory Arc */}
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#c8102e"
          emissive="#c8102e"
          emissiveIntensity={0.55}
          roughness={0.3}
        />
      </mesh>

      {/* 3 Milestone Nodes: Ideate -> Validate -> Launch */}
      {[0.08, 0.52, 0.96].map((t, index) => {
        const pt = trajectoryCurve.getPoint(t);
        const colors = ['#f5f2eb', '#d89a3c', '#c8102e'];
        return (
          <mesh key={t} position={[pt.x, pt.y, pt.z]}>
            <sphereGeometry args={[index === 2 ? 0.11 : 0.08, 16, 16]} />
            <meshStandardMaterial
              color={colors[index]}
              emissive={colors[index]}
              emissiveIntensity={0.65}
            />
          </mesh>
        );
      })}

      {/* Travelling Launch Beacon */}
      <mesh ref={beaconRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Subtle Rising Trajectory Sparks */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparkPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#d89a3c"
          size={isMobile ? 0.036 : 0.03}
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function LaunchExperience3D() {
  const webglAvailable = useWebGLAvailable();
  const reducedMotion = useReducedMotionPreference();
  const isMobile = useIsMobileViewport();
  const isTouch = useIsTouchDevice();

  if (!webglAvailable || reducedMotion) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src="/assets/graphics/hero-fallback.svg"
          alt="Ascending venture trajectory graphic representing Ideate, Validate, Launch"
          className="w-full max-w-[360px] h-auto object-contain opacity-90"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[200px]" aria-hidden="true">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <img
              src="/assets/graphics/hero-fallback.svg"
              alt=""
              className="w-full max-w-[320px] h-auto object-contain opacity-70"
            />
          </div>
        }
      >
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0.15, 4.35], fov: 42 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 4, 4]} intensity={1.5} color="#f5f2eb" />
          <EntrepreneurLaunchTrajectory isMobile={isMobile} isTouch={isTouch} />
        </Canvas>
      </Suspense>
    </div>
  );
}
