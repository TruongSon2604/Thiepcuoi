import React from "react";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Info from "./components/Info";
import Gallery from "./components/Gallery";
import Gifting from "./components/Gifting";
import Music from "./components/Music";
import "./App.css";
import Countdown from "./components/Countdown";
import MapComponent from "./components/Map";

function App() {
  return (
    <>
      <Hero />
      <Intro />
      <Info />
      {/* <MapComponent /> */}
      <Gallery />
      {/* <Gifting /> */}

      <Music />
      {/* <Countdown /> */}
    </>
  );
}

export default App;
