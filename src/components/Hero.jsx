import React from "react";
import { useReveal } from "../hooks/useReveal";
import { images } from "../assets";

const Hero = () => {
  const { ref, visible } = useReveal();

  // Tạo hàm để áp dụng delay cho từng phần tử
  const getRevealAnimation = (isVisible, delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: `translateY(${isVisible ? 0 : 40}px)`,
    transition: `opacity 1s ease-out ${delay}s, transform 1s ease-out ${delay}s`,
  });

  return (
    <section ref={ref} className="hero-section">
      <div>
        <div style={getRevealAnimation(visible, 0)}>
          <p className="hero-intro">
            Wedding Invitation
            {/* Trân trọng mời bạn đến với buổi tiệc rượu chung vui cùng */}
          </p>
        </div>

        <div style={getRevealAnimation(visible, 0.2)}>
          <h1 className="hero-names">Huy & Quynh</h1>
        </div>

        <div
          className="hero-image-container"
          style={getRevealAnimation(visible, 0.4)}
        >
          <img src={images.gallery1} alt="Huy & Quynh" />
        </div>

        <div style={getRevealAnimation(visible, 0.6)}>
          <p className="hero-date">Vào lúc 11:00 | Thứ Bảy, 28.12.2024</p>
        </div>
      </div>

    </section>
  );
};

export default Hero;
