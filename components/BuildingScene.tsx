"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Sparkles,
  useGLTF,
} from "@react-three/drei";

function Model() {
  const model = useGLTF("/models/building.glb");

  return (
    <primitive
      object={model.scene}
      scale={2}
      position={[0, -1, 0]}
    />
  );
}

export default function BuildingScene() {
  return (
    <section className="relative h-screen bg-black overflow-hidden">

      {/* Title */}
      <div className="absolute top-20 left-10 z-10">

        <p className="text-orange-400 tracking-[0.4em] mb-4">
          3D EXPERIENCE
        </p>

        <h2 className="text-5xl md:text-7xl font-black leading-tight text-white">
          FUTURISTIC
          <br />
          ARCHITECTURE
        </h2>

      </div>

      {/* Background Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl"
        style={{
          width: "500px",
          height: "500px",
        }}
      />

      {/* 3D Scene */}
      <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>

        {/* Environment */}
        <Environment preset="city" />

        {/* Lights */}
        <ambientLight intensity={1} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        {/* Sparkles */}
        <Sparkles
          count={120}
          scale={[20, 10, 20]}
          size={3}
          speed={0.4}
        />

        {/* GLB Model */}
        <Model />

        {/* Controls */}
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
        />

      </Canvas>

    </section>
  );
}