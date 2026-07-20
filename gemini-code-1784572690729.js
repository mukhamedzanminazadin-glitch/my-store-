import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BurgerPrimitives() {
  const bunTop = useRef();
  const tomato = useRef();
  const cheese = useRef();
  const patty = useRef();
  const lettuce = useRef();
  const bunBottom = useRef();

  useEffect(() => {
    const parts = [
      { ref: bunTop, y: 3, rotation: 0.5 },
      { ref: tomato, y: 1.8, rotation: -0.3 },
      { ref: cheese, y: 0.9, rotation: 0.4 },
      { ref: patty, y: -0.2, rotation: -0.5 },
      { ref: lettuce, y: -1.2, rotation: 0.3 },
      { ref: bunBottom, y: -2.5, rotation: -0.2 },
    ];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Скроллмен қатар қозғалу
      },
    });

    parts.forEach(({ ref, y, rotation }) => {
      if (!ref.current) return;
      tl.to(
        ref.current.position,
        { y, duration: 1, ease: 'power2.out' },
        0
      ).to(
        ref.current.rotation,
        { z: rotation, x: rotation * 0.5, duration: 1, ease: 'power2.out' },
        0
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Жоғарғы нан (Top Bun) */}
      <group ref={bunTop} position={[0, 1.2, 0]}>
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[1.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d48c46" roughness={0.4} />
        </mesh>
      </group>

      {/* Помидор (Tomato) */}
      <group ref={tomato} position={[0, 0.7, 0]}>
        <mesh>
          <cylinderGeometry args={[1.3, 1.3, 0.1, 32]} />
          <meshStandardMaterial color="#e63946" roughness={0.3} />
        </mesh>
      </group>

      {/* Сыр (Cheese) */}
      <group ref={cheese} position={[0, 0.4, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.4, 2.4]} />
          <meshStandardMaterial color="#ffb703" side={2} />
        </mesh>
      </group>

      {/* Котлета (Patty) */}
      <group ref={patty} position={[0, 0.1, 0]}>
        <mesh>
          <cylinderGeometry args={[1.4, 1.4, 0.3, 32]} />
          <meshStandardMaterial color="#4a2810" roughness={0.8} />
        </mesh>
      </group>

      {/* Салат жапырағы (Lettuce) */}
      <group ref={lettuce} position={[0, -0.2, 0]}>
        <mesh>
          <cylinderGeometry args={[1.6, 1.5, 0.05, 32]} />
          <meshStandardMaterial color="#55a630" roughness={0.5} />
        </mesh>
      </group>

      {/* Төменгі нан (Bottom Bun) */}
      <group ref={bunBottom} position={[0, -0.6, 0]}>
        <mesh>
          <cylinderGeometry args={[1.4, 1.3, 0.4, 32]} />
          <meshStandardMaterial color="#d48c46" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}