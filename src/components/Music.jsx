import React, { useState, useRef, useEffect } from "react";
import { assets } from "../assets";

const Music = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (playing) {
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  }, [playing]);

  return (
    <div className="music-player">
      <button
        onClick={() => setPlaying((prev) => !prev)}
        className={playing ? "playing" : ""}
      >
        {playing ? "Tạm Dừng" : "Phát Nhạc"}
      </button>
      <audio ref={audioRef} loop src={assets.music} />
    </div>
  );
};

export default Music;
// import React, { useState, useRef, useEffect } from "react";
// import { assets } from "../assets";

// const Music = () => {
//   const [playing, setPlaying] = useState(true); // mặc định phát nhạc
//   const audioRef = useRef(null);

//   useEffect(() => {
//     const audioEl = audioRef.current;
//     if (!audioEl) return;

//     // Thử play khi load
//     audioEl.play().catch(() => {
//       console.log("Autoplay bị chặn, nhạc sẽ không phát ngay");
//     });
//   }, []);

//   useEffect(() => {
//     const audioEl = audioRef.current;
//     if (!audioEl) return;
//     if (playing) {
//       audioEl.play().catch(() => {});
//     } else {
//       audioEl.pause();
//     }
//   }, [playing]);

//   return (
//     <div className="music-player">
//       <button onClick={() => setPlaying((prev) => !prev)}>
//         {playing ? "Tạm Dừng" : "Phát Nhạc"}
//       </button>
//       <audio ref={audioRef} loop src={assets.music} />
//     </div>
//   );
// };

// export default Music;
