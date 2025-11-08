import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect } from "react";
import { Experience } from "./components/Experience";
import { UI } from "./components/UI";

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <UI />
      <Loader />
      <Canvas 
        shadows 
        camera={{ 
          position: [-2, 1, 5], 
          fov: isMobile ? 40 : 30 
        }}
        dpr={isMobile ? [1, 2] : [1, 2]}
      >
        <color attach="background" args={["#501899"]} />
        <fog attach="fog" args={["#501899", 5, 20]} />
        <group position-y={-1}>
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
        </group>
      </Canvas>
    </>
  );
}

export default App;
