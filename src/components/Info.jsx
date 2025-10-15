import React from "react";
import { useReveal } from "../hooks/useReveal";
import { images } from "../assets";

// Component con cho thông tin từng nhà
const FamilyInfo = ({ side, name, parent1, parent2, avatar, delay }) => {
  const { ref, visible } = useReveal();

  const getRevealAnimation = (d) => ({
    opacity: visible ? 1 : 0,
    transform: `translateY(${visible ? 0 : 30}px)`,
    transition: `opacity 0.8s ease-out ${d}s, transform 0.8s ease-out ${d}s`,
  });

  return (
    <div ref={ref} className="family-card">
      <div className="family-avatar" style={getRevealAnimation(delay)}>
        <img src={avatar} alt={name} />
      </div>
      <div className="family-details">
        <p className="family-side" style={getRevealAnimation(delay + 0.2)}>
          {side}
        </p>
        <h3 className="family-name" style={getRevealAnimation(delay + 0.3)}>
          {name}
        </h3>
        <p className="family-parents" style={getRevealAnimation(delay + 0.4)}>
          Là {side === "Nhà Trai" ? "trưởng nam" : "ái nữ"} của Ông: {parent1}{" "}
          <br /> và Bà: {parent2}
        </p>
      </div>
    </div>
  );
};

const Info = () => {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className="info-section-reimagined">
      <div className={`info-card-container ${visible ? "visible" : ""}`}>
        {/* <img
          src={images.cornerDecoration}
          alt="Decoration"
          className="corner-decoration top-left"
        />
        <img
          src={images.cornerDecoration}
          alt="Decoration"
          className="corner-decoration top-right"
        /> */}

        <div className="info-header">
          <p>Trân trọng báo tin</p>
          <h2>Lễ Thành Hôn</h2>
          <p>Sự hiện diện của bạn là niềm vinh hạnh cho gia đình chúng tôi</p>
        </div>

        <div className="family-info-container">
          <FamilyInfo
            side="Nhà Trai"
            name="Huy Le"
            parent1="Nguyễn Văn A"
            parent2="Trần Thị B"
            avatar={images.groomAvatar}
            delay={0.2}
          />
          <div className="and-symbol-info">&</div>
          <FamilyInfo
            side="Nhà Gái"
            name="Diem Quynh"
            parent1="Lê Văn C"
            parent2="Phạm Thị D"
            avatar={images.brideAvatar}
            delay={0.4}
          />
        </div>

        {/* <img
          src={images.line}
          alt="Divider"
          className="info-divider"
        /> */}

        <div className="event-details">
          <div className="event-item">
            <h4>Hôn Lễ Được Cử Hành Vào</h4>
            <p>10:30 | Thứ Bảy, 28.12.2024</p>
          </div>
          <div className="event-item">
            <h4>Tại</h4>
            <p>Tư gia nhà gái</p>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              Xem bản đồ
            </a>
          </div>
        </div>

        {/* <img
          src={images.cornerDecoration}
          alt="Decoration"
          className="corner-decoration bottom-left"
        />
        <img
          src={images.cornerDecoration}
          alt="Decoration"
          className="corner-decoration bottom-right"
        /> */}
      </div>
    </section>
  );
};

export default Info;
