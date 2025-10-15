import React from "react";
import { useReveal } from "../hooks/useReveal";
import { images } from "../assets";

const BankInfoCard = ({
  bankName,
  accountNumber,
  accountName,
  qrCodeImage,
  delay,
}) => {
  const { ref, visible } = useReveal();

  const getRevealAnimation = (d) => ({
    opacity: visible ? 1 : 0,
    transform: `translateY(${visible ? 0 : 40}px)`,
    transition: `opacity 1s ease-out ${d}s, transform 1s ease-out ${d}s`,
  });

  return (
    <div ref={ref} className="bank-card" style={getRevealAnimation(delay)}>
      <h4 className="bank-name">{bankName}</h4>
      <p className="account-number">STK: {accountNumber}</p>
      <p className="account-name">CTK: {accountName}</p>
      {qrCodeImage && (
        <img
          src={qrCodeImage}
          alt={`${bankName} QR Code`}
          className="qr-code"
        />
      )}
    </div>
  );
};

const Gifting = () => {
  const { ref, visible } = useReveal();

  const getRevealAnimation = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: `translateY(${visible ? 0 : 40}px)`,
    transition: `opacity 1s ease-out ${delay}s, transform 1s ease-out ${delay}s`,
  });

  return (
    <section ref={ref} className="gifting-section">
      <img
        src={images.cornerDecoration}
        alt="Decoration"
        className="corner-decoration top-left"
      />
      <img
        src={images.cornerDecoration}
        alt="Decoration"
        className="corner-decoration top-right"
      />

      <h2 style={getRevealAnimation(0)}>Mừng cưới</h2>
      <p className="gifting-subtitle" style={getRevealAnimation(0.2)}>
        Với những ai ở xa không thể tham dự, bạn có thể gửi lời chúc mừng đến cô
        dâu, chú rể qua thông tin dưới đây.
      </p>

      <div className="bank-cards-container">
        <BankInfoCard
          bankName="Ngân hàng A"
          accountNumber="123 456 789"
          accountName="THANH PHU"
          // qrCodeImage={images.qrCodePhu} // Thêm ảnh QR nếu có
          delay={0.4}
        />
        <BankInfoCard
          bankName="Ngân hàng B"
          accountNumber="987 654 321"
          accountName="NGOC DIEU"
          // qrCodeImage={images.qrCodeDieu} // Thêm ảnh QR nếu có
          delay={0.6}
        />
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

export default Gifting;
