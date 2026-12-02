import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useRef, useMemo, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'
import gsap from 'gsap'

// Where the computer sits on each page (s = size)
const POSES = {
  '/': { x: 2.3, y: 0, s: 0.95 },
  '/services': { x: -2.6, y: 0.2, s: 0.7 },
  '/about': { x: 2.6, y: -0.2, s: 0.75 },
  '/contact': { x: 0, y: 1.6, s: 0.5 },
  '/projects': { x: 2.8, y: 1.2, s: 0.55 },
  '/pricing': { x: -2.8, y: 1.2, s: 0.55 },
}

// Draws the screen picture: code lines + DT SOLUTION logo
function makeScreenTexture() {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 640
  const g = c.getContext('2d')
  const bg = g.createLinearGradient(0, 0, 1024, 640)
  bg.addColorStop(0, '#0b1240')
  bg.addColorStop(1, '#2a1450')
  g.fillStyle = bg
  g.fillRect(0, 0, 1024, 640)
  const cols = ['#5b7cff', '#ff6b5a', '#a9bbff', '#7ee0c3']
  g.globalAlpha = 0.75
  for (let i = 0; i < 10; i++) {
    g.fillStyle = cols[i % 4]
    g.fillRect(50 + (i % 3) * 40, 60 + i * 50, 120 + ((i * 97) % 260), 14)
  }
  g.globalAlpha = 1
  g.textAlign = 'center'
  g.fillStyle = '#e8eeff'
  g.font = '800 230px Sora, sans-serif'
  g.fillText('DT', 750, 380)
  g.fillStyle = '#ff6b5a'
  g.font = '600 44px Sora, sans-serif'
  g.fillText('SOLUTION', 750, 450)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Computer() {
  const group = useRef()
  const pc = useRef()
  const ring = useRef()
  const { pathname } = useLocation()
  const screenTex = useMemo(makeScreenTexture, [])

  useEffect(() => {
    const p = POSES[pathname] || POSES['/']
    const g = group.current
    gsap.to(g.position, { x: p.x, y: p.y, duration: 1.6, ease: 'power3.inOut' })
    gsap.to(g.scale, { x: p.s, y: p.s, z: p.s, duration: 1.6, ease: 'power3.inOut' })
    // full spin so the screen ends up facing you again
    gsap.to(g.rotation, { y: '+=6.28318', duration: 1.6, ease: 'power3.inOut' })
  }, [pathname])

  useFrame(({ clock }, dt) => {
    // gentle sway so the screen stays visible
    pc.current.rotation.y = -0.3 + Math.sin(clock.elapsedTime * 0.5) * 0.35
    ring.current.rotation.x += dt * 0.12
    ring.current.rotation.y += dt * 0.18
  })

  const metal = { color: '#0d1438', metalness: 0.8, roughness: 0.3 }

  return (
    <group ref={group} position={[2.3, 0, 0]} scale={0.95}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.8}>
        {/* futuristic wireframe shell around the computer */}
        <mesh ref={ring}>
          <icosahedronGeometry args={[2.9, 1]} />
          <meshBasicMaterial color="#5b7cff" wireframe transparent opacity={0.3} />
        </mesh>

        <group ref={pc}>
          {/* monitor body */}
          <mesh>
            <boxGeometry args={[3.2, 2.0, 0.12]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          {/* screen */}
          <mesh position={[0, 0, 0.065]}>
            <planeGeometry args={[3.0, 1.8]} />
            <meshBasicMaterial map={screenTex} toneMapped={false} />
          </mesh>
          {/* stand + base */}
          <mesh position={[0, -1.25, -0.05]}>
            <boxGeometry args={[0.25, 0.6, 0.1]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          <mesh position={[0, -1.57, 0.1]}>
            <boxGeometry args={[1.2, 0.06, 0.7]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          {/* keyboard */}
          <mesh position={[0, -1.6, 1.1]} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[2.2, 0.06, 0.7]} />
            <meshStandardMaterial color="#141c52" metalness={0.6} roughness={0.4} emissive="#ff6b5a" emissiveIntensity={0.15} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

function Particles({ count = 900 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 9
      const t = Math.random() * Math.PI * 2
      const p = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(p) * Math.cos(t)
      a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t)
      a[i * 3 + 2] = r * Math.cos(p)
    }
    return a
  }, [count])
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.02 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#a9bbff" transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={60} color="#8fa4ff" />
        <pointLight position={[-5, -3, 2]} intensity={40} color="#ff6b5a" />
        <Computer />
        <Particles />
        <Rig />
      </Canvas>
    </div>
  )
}