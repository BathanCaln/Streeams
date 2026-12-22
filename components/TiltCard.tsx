"use client";
import { useState, useRef, MouseEvent } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard = ({ children, className = "" }: TiltCardProps) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse'un kart içindeki konumu
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Döndürme hesaplaması (Merkezden uzaklaştıkça artar)
    const rotateX = ((mouseY - height / 2) / height) * -20; // -20 derece max eğim
    const rotateY = ((mouseX - width / 2) / width) * 20;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    // Mouse çıkınca kartı düzelt
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.1s ease-out", // Hızlı tepki
      }}
      className={`transform-style-3d ${className}`}
    >
      {children}
    </div>
  );
};

export default TiltCard;