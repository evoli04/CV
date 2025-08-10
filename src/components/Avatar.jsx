import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

// 3D Model bileşeni
function AvatarModel() {
  // Ücretsiz model: https://sketchfab.com/3d-models/free-characters
  const { nodes, materials } = useGLTF('/avatar.glb') // Kendi modelinizin yolunu ekleyin

  return (
    <mesh geometry={nodes.character.geometry} material={materials.skin}>
      <meshStandardMaterial color="#f0c0a8" />
    </mesh>
  )
}

// Ana Avatar bileşeni
export default function Avatar() {
  return (
    <div style={{ width: '300px', height: '300px' }}>
      <Canvas camera={{ position: [0, 0, 2], fov: 50 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <AvatarModel />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  )
}