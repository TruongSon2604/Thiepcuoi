import React from "react";
import { useReveal } from "../hooks/useReveal";
import { images } from "../assets";

const Gallery = () => {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className="gallery-section">
      <div className="gallery-container">
        <h2 className={`gallery-title ${visible ? "visible" : ""}`}>
          Memories
        </h2>
        <div className={`gallery-grid memories ${visible ? "visible" : ""}`}>
          {images.gallery.map((src, i) => (
            <div key={i} className="gallery-item">
              <img src={src} alt={`Wedding gallery ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
