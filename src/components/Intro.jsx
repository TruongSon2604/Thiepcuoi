import React from "react";
import { useReveal } from "../hooks/useReveal";
import { images } from "../assets";

const Intro = () => {
  const { ref, visible } = useReveal();

  const getRevealAnimation = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: `translateY(${visible ? 0 : 40}px)`,
    transition: `opacity 1s ease-out ${delay}s, transform 1s ease-out ${delay}s`,
  });

  return (
    <section ref={ref} className="intro-section">
      <img
        src={images.gallery1}
        alt="Decoration"
        className="corner-decoration top-left"
      />
      <img
        src={images.gallery1}
        alt="Decoration"
        className="corner-decoration top-right"
      />

      <div style={getRevealAnimation(0)}>
        <p className="intro-text">
          " Hạnh phúc lớn nhất của đời người là tìm được một người bạn đời tri
          kỷ, để cùng nhau sẻ chia mọi khoảnh khắc, cùng nhau vượt qua mọi giông
          bão, và cùng nhau xây dựng một mái ấm yêu thương. "
        </p>
      </div>

      <div style={getRevealAnimation(0.2)}>
        <img src={images.line} alt="Divider" className="divider-decoration" />
      </div>

      <div className="couple-info" style={getRevealAnimation(0.4)}>
        <div className="person-info">
          <h4>Chú rể</h4>
          <h3>Huy Le</h3>
          <p>Con trai thứ trong gia đình</p>
        </div>
        <div className="and-symbol">&</div>
        <div className="person-info">
          <h4>Cô dâu</h4>
          <h3>Diem Quynh</h3>
          <p>Con gái ô trong gia đình</p>
        </div>
      </div>

      <img
        src={images.cornerDecoration}
        alt="Decoration"
        className="corner-decoration bottom-left"
      />
      <img
        src={images.cornerDecoration}
        alt="Decoration"
        className="corner-decoration bottom-right"
      />
    </section>
  );
};

export default Intro;
