import {
  Box,
  Environment,
  Float,
  Gltf,
  PivotControls,
  AsciiRenderer,
} from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useAtom } from "jotai";
import { useRef, useMemo } from "react";
import { skibidiAtom } from "./UI";
import { WiggleBox } from "./WiggleBox";

export const Experience = () => {
  const kebabs = useRef();
  const [skibidi] = useAtom(skibidiAtom);
  const { viewport } = useThree();
  
  // Определяем, мобильное ли устройство на основе размера viewport
  const isMobile = useMemo(() => viewport.width < 4, [viewport.width]);
  
  // Адаптивные позиции для мобильных устройств
  const kebabPositions = useMemo(() => {
    if (isMobile) {
      return [
        { position: [0.5, 0.5, 1], speed: 6, floatIntensity: 1, rotationIntensity: 2 },
        { position: [-0.5, 0.5, 1], speed: 8, floatIntensity: 1, rotationIntensity: 6 },
        { position: [0, 0.5, -1.5], speed: 12, rotationIntensity: 1, floatIntensity: 3 },
      ];
    }
    return [
      { position: [2.5, 1, 1], speed: 6, floatIntensity: 3, rotationIntensity: 2 },
      { position: [-2.5, 1, 1], speed: 8, floatIntensity: 2, rotationIntensity: 6 },
      { position: [0, 1, -2.5], speed: 12, rotationIntensity: 4, floatIntensity: 3 },
    ];
  }, [isMobile]);

  useFrame(({}) => {
    if(kebabs.current) {
    kebabs.current.rotation.y += 0.01;
  }
  });

  return (
    <>
      <Environment preset="sunset" />
      {skibidi && (
        <group ref={kebabs}>
          {kebabPositions.map((props, index) => (
            <Float key={index} {...props}>
              <Gltf scale={isMobile ? 0.15 : 0.2} src="/models/Kebab.glb" castShadow />
            </Float>
          ))}
        </group>
      )}
      <PivotControls 
        depthTest={false}
      >
        <WiggleBox />
      </PivotControls>
      <directionalLight position={[0, 2, 5]} intensity={2.5} castShadow />
      <pointLight position={[0, 1, 2]} intensity={20.5} />
      <directionalLight position={[-1, 0, -5]} intensity={5} color={"red"} />
      <directionalLight position={[1, 0, -5]} intensity={12} color={"blue"} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#956ec8" />
      </mesh>
    </>
  );
};
