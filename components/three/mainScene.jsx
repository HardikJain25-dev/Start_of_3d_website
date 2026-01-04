// import { Environment, OrbitControls } from "@react-three/drei";
// import { Canvas } from "@react-three/fiber";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function MainScene() {
    const can1Ref = useRef();
    const can1spinRef = useRef();
    const initialPosition = [0, 0, 0];
    const initialRotation = [0, 0, 0];

    useGSAP(() => {
        const timeline = gsap.timeline({
            scrollTrigger:{
                trigger: 'body',
                start:'top top',
                end:'bottom bottom',
                scrub: true,
                markers: true
            }
        })

        timeline.to(can1Ref.current.position,{
            x:0.5,
            y:0,
            z:3
        })
        .to(can1Ref.current.position,{
            x:0,
            y:0,
            z:0,
        })
        .to(can1spinRef.current.rotation,{
            y:Math.PI/4,
            ease: "none",
            duration: 3
        })
        .to(can1Ref.current.position,{
            x:-2,
            y:1,
            z:-1,
            ease: "power1.inOut",
            duration: 1
        })
    },[])
  return (
    <>
      <group ref={can1Ref} position={initialPosition} rotation={initialRotation}>
        <group ref={can1spinRef}>
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="orange" />
          </mesh>
        </group>
      </group>
    </>
  );
}
