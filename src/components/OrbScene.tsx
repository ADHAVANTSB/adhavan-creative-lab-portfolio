import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

const orbVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    vPos = position;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const orbFragment = /* glsl */ `
  precision highp float;

  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    float n = fbm(vPos * 2.1 + vec3(0.0, uTime * 0.09, uTime * 0.05));
    float detail = fbm(vPos * 5.1 - vec3(uTime * 0.05));
    float filament = smoothstep(0.76, 0.98, fbm(vPos * 3.3 + vec3(uTime * 0.12, 0.0, uTime * 0.04)));

    float fres = pow(
      1.0 - clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0),
      2.2
    );

    vec3 deep = vec3(0.012, 0.018, 0.09);
    vec3 violet = vec3(0.20, 0.11, 0.62);
    vec3 bright = vec3(0.50, 0.35, 1.0);
    vec3 cyan = vec3(0.32, 0.86, 1.0);

    float core = pow(
      clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0),
      1.7
    );

    vec3 color = mix(deep, violet, smoothstep(0.18, 0.86, n));
    color = mix(color, bright, smoothstep(0.55, 0.96, detail) * 0.65);
    color += cyan * filament * 0.42;
    color += cyan * fres * 0.95;
    color += vec3(0.34, 0.2, 0.9) * pow(fres, 3.0) * 0.5;
    color += vec3(0.42, 0.24, 1.0) * core * 0.45;

    gl_FragColor = vec4(color, 1.0);
  }
`

const gemVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const gemFragment = /* glsl */ `
  precision highp float;

  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vec3 n = normalize(vNormalW);
    float facing = clamp(dot(n, normalize(vViewDir)), 0.0, 1.0);
    float fres = pow(1.0 - facing, 1.6);
    float shade = clamp(dot(n, normalize(vec3(0.35, 0.9, 0.55))), 0.0, 1.0);

    vec3 deep = vec3(0.05, 0.04, 0.18);
    vec3 tint = vec3(0.42, 0.3, 0.95);
    vec3 color = mix(deep, tint, 0.3 + shade * 0.5);
    color += vec3(0.28, 0.55, 1.0) * fres * 0.55;

    gl_FragColor = vec4(color, 0.07 + fres * 0.16 + shade * 0.04);
  }
`

const glowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const haloFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(smoothstep(1.0, 0.0, d), 2.6);
    vec3 color = mix(vec3(0.16, 0.11, 0.55), vec3(0.32, 0.72, 1.0), a * 0.7);
    gl_FragColor = vec4(color, a * 0.68);
  }
`

const beamFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    float edge = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
    float body = sin(vUv.y * 3.14159);
    float shimmer = 0.85 + 0.15 * sin(vUv.y * 18.0 + uTime * 0.8);
    vec3 color = mix(vec3(0.35, 0.42, 1.0), vec3(0.4, 0.9, 1.0), vUv.y);
    gl_FragColor = vec4(color, body * edge * 0.24 * shimmer);
  }
`

const floorFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(smoothstep(1.0, 0.0, d), 2.0);
    gl_FragColor = vec4(vec3(0.22, 0.42, 0.95), a * 0.22);
  }
`

function mulberry32(seed: number) {
  return function random() {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Orb() {
  const material = useRef<THREE.ShaderMaterial>(null)
  const sphere = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state, delta) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime
    }
    if (sphere.current) {
      sphere.current.rotation.y += delta * 0.075
      sphere.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08
    }
  })

  return (
    <group>
      <mesh ref={sphere}>
        <sphereGeometry args={[1.06, 64, 64]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={orbVertex}
          fragmentShader={orbFragment}
        />
      </mesh>
      <mesh scale={0.46}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial
          color="#c4b5fd"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight color="#8b5cf6" intensity={14} distance={4} />
    </group>
  )
}

function Gem() {
  const group = useRef<THREE.Group>(null)

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.9, 0)
    geo.scale(1.02, 1.06, 1.02)
    return geo
  }, [])

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry])

  const vertices = useMemo(() => {
    const position = geometry.getAttribute('position')
    const seen = new Set<string>()
    const points: Array<[number, number, number]> = []
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i)
      const y = position.getY(i)
      const z = position.getZ(i)
      const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`
      if (seen.has(key)) continue
      seen.add(key)
      points.push([x, y, z])
    }
    return points
  }, [geometry])

  useEffect(() => {
    return () => {
      geometry.dispose()
      edges.dispose()
    }
  }, [geometry, edges])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.045
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.05
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <shaderMaterial
          vertexShader={gemVertex}
          fragmentShader={gemFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial
          color="#b4e6ff"
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      {vertices.map((position) => (
        <mesh key={position.join(',')} position={position}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial
            color="#e0f8ff"
            transparent
            opacity={0.85}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function Rings() {
  const inner = useRef<THREE.Group>(null)
  const outer = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (inner.current) inner.current.rotation.z += delta * 0.09
    if (outer.current) outer.current.rotation.z -= delta * 0.05
  })

  return (
    <>
      <group rotation={[1.12, 0.12, 0.35]}>
        <group ref={inner}>
          <mesh>
            <torusGeometry args={[2.32, 0.007, 6, 128]} />
            <meshBasicMaterial
              color="#9fd8ff"
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[2.32, 0, 0]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial
              color="#dff8ff"
              transparent
              opacity={0.9}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[-2.32, 0, 0]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial
              color="#a5b4fc"
              transparent
              opacity={0.7}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      <group rotation={[-1.02, 0.38, -0.28]}>
        <group ref={outer}>
          <mesh>
            <torusGeometry args={[2.68, 0.005, 6, 128]} />
            <meshBasicMaterial
              color="#818cf8"
              transparent
              opacity={0.3}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.05, 0.003, 6, 128]} />
        <meshBasicMaterial
          color="#dbeafe"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  )
}

function Particles() {
  const group = useRef<THREE.Group>(null)

  const positions = useMemo(() => {
    const random = mulberry32(4217)
    const count = 380
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + random() * 3.6
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = radius * Math.cos(phi) * 0.72
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.55
    }
    return array
  }, [])

  const sparks = useMemo(() => {
    const random = mulberry32(901)
    const count = 34
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 1.35 + random() * 1.5
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = radius * Math.cos(phi) * 0.9
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return array
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.012
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.04
  })

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#cfe8ff"
          size={0.019}
          sizeAttenuation
          transparent
          opacity={0.62}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparks, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#d8f6ff"
          size={0.042}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

function Platform() {
  const group = useRef<THREE.Group>(null)
  const beamMaterial = useRef<THREE.ShaderMaterial>(null)
  const beamUniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state) => {
    if (group.current) {
      group.current.position.y =
        -2.3 + Math.sin(state.clock.elapsedTime * 0.65) * 0.025
    }
    if (beamMaterial.current) {
      beamMaterial.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <group ref={group} position={[0, -2.3, 0]}>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.46, 0.96, 1.45, 32, 1, true]} />
        <shaderMaterial
          ref={beamMaterial}
          uniforms={beamUniforms}
          vertexShader={glowVertex}
          fragmentShader={beamFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh>
        <cylinderGeometry args={[1.36, 1.27, 0.09, 56]} />
        <meshStandardMaterial
          color="#070d20"
          metalness={0.85}
          roughness={0.28}
          emissive="#0b1440"
          emissiveIntensity={0.7}
        />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.012, 56]} />
        <meshBasicMaterial color="#16235c" transparent opacity={0.78} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
        <torusGeometry args={[1.4, 0.008, 6, 128]} />
        <meshBasicMaterial
          color="#67e8f9"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
        <torusGeometry args={[1.68, 0.004, 6, 128]} />
        <meshBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight
        color="#67e8f9"
        intensity={5}
        distance={4.5}
        position={[0, 0.3, 0]}
      />
    </group>
  )
}

function Scene() {
  const interactive = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!interactive.current) return
    const targetY = state.pointer.x * 0.2
    const targetX = -state.pointer.y * 0.1
    interactive.current.rotation.y = THREE.MathUtils.damp(
      interactive.current.rotation.y,
      targetY,
      2.2,
      delta,
    )
    interactive.current.rotation.x = THREE.MathUtils.damp(
      interactive.current.rotation.x,
      targetX,
      2.2,
      delta,
    )
    interactive.current.position.y =
      0.12 + Math.sin(state.clock.elapsedTime * 0.55) * 0.03
  })

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[0, 3, 4]}
        intensity={0.7}
        color="#c7d2fe"
      />
      <pointLight
        position={[3, 2.5, 4]}
        intensity={38}
        distance={14}
        color="#8b5cf6"
      />
      <pointLight
        position={[-3.2, -0.6, 3]}
        intensity={22}
        distance={12}
        color="#22d3ee"
      />

      <mesh position={[0, 0.12, -1.35]} scale={5.8}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={glowVertex}
          fragmentShader={haloFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <group ref={interactive}>
        <Orb />
        <Gem />
        <Rings />
      </group>

      <Particles />
      <Platform />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.34, 0]}>
        <planeGeometry args={[5.6, 5.6]} />
        <shaderMaterial
          vertexShader={glowVertex}
          fragmentShader={floorFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  )
}

interface OrbSceneProps {
  active?: boolean
}

export default function OrbScene({ active = true }: OrbSceneProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 8.4], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        stencil: false,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <Scene />
    </Canvas>
  )
}
