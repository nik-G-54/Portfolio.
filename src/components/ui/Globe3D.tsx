import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'

function HolographicMap() {
  const groupRef = useRef<THREE.Group>(null)

  // Load the equirectangular world map texture copied from the correct user map screenshot (626x518 aspect ratio)
  const mapTexture = useLoader(THREE.TextureLoader, '/world-map-image.png')

  // Smoothly tilt the planar map in 3D space based on mouse cursor parallax
  useFrame((state) => {
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.35 // pitch tilt
      const targetY = state.pointer.x * 0.35 // yaw tilt

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08)
    }
  })

  // Calculated coordinates on a 3.63 x 3.0 plane (matching 626x518 image aspect ratio) for Uttar Pradesh, India
  const x = 0.90
  const y = 0.15
  const z = 0.02

  return (
    <group ref={groupRef}>
      {/* 1. Cyberpunk coordinates grid slightly behind the map */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[3.9, 3.2]} />
        <meshBasicMaterial
          color="#7c3aed"
          wireframe={true}
          transparent={true}
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* 2. Self-Illuminated Provided World Map Image */}
      <mesh>
        <planeGeometry args={[3.63, 3.0]} />
        <meshBasicMaterial
          map={mapTexture}
          transparent={true}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 3. Glowing pulsing beacon at Uttar Pradesh, India */}
      <group position={[x, y, z]}>
        {/* Core point */}
        <mesh>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* Pulsing ring */}
        <mesh>
          <ringGeometry args={[0.06, 0.14, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.65} side={THREE.DoubleSide} />
        </mesh>

        {/* Dynamic HTML Tooltip matched to design concept */}
        <Html distanceFactor={6} center>
          <div className="flex flex-col items-center pointer-events-none select-none">
            {/* Tooltip Pill */}
            <div className="bg-[#120F17]/95 border border-neutral-700/80 px-3.5 py-2 rounded-xl text-[11px] font-mono text-white whitespace-nowrap shadow-2xl backdrop-blur-md flex items-center gap-2 mb-3 transform -translate-y-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-db-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-db-cyan"></span>
              </span>
              <span>Uttar Pradesh, India 🇮🇳</span>
            </div>
            {/* Vertical Laser Connector Line */}
            <div className="w-[1.5px] h-12 bg-gradient-to-t from-db-cyan via-db-cyan/40 to-transparent shadow-glow" />
          </div>
        </Html>
      </group>
    </group>
  )
}

export default function Globe3D() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full aspect-square md:h-[450px] bg-black/20 rounded-2xl border border-white/5 flex items-center justify-center text-sm font-mono text-gray-500">
        Loading 3D Planar Sandbox...
      </div>
    )
  }

  return (
    <div className="w-full aspect-square md:h-[450px] relative bg-black/10 rounded-2xl border border-white/5 shadow-2xl overflow-hidden group">
      {/* Background neon dust/glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-50 transition-opacity group-hover:opacity-75 duration-500" />

      {/* R3F WebGL Canvas */}
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.0} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />

        <HolographicMap />

        {/* Orbit controls with zoom/pan disabled to prevent window scrolling blockage */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
          rotateSpeed={0.5}
        />
      </Canvas>

      {/* Interactive indicator overlay */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-[9px] font-mono text-gray-500 uppercase tracking-widest pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-300">
        ← Move Cursor to Tilt Sandbox →
      </div>
    </div>
  )
}
