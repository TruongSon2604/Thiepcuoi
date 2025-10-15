import React, { useState, useEffect } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CountdownBox = ({ value, label }) => (
  <div className="countdown-box">
    <div className="countdown-value">{value.toString().padStart(2, "0")}</div>
    <div className="countdown-label">{label}</div>
  </div>
);

const Countdown = () => {
  const target = new Date("2024-12-28T10:30:00").getTime();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const { ref, visible } = useScrollReveal();

  return (
    <section ref={ref} className="countdown-section">
      <div className={`countdown-container ${visible ? "visible" : ""}`}>
        <h2>Save The Date</h2>
        <div className="countdown-grid">
          <CountdownBox value={days} label="Days" />
          <CountdownBox value={hours} label="Hours" />
          <CountdownBox value={mins} label="Minutes" />
          <CountdownBox value={secs} label="Seconds" />
        </div>
      </div>
    </section>
  );
};

export default Countdown;
