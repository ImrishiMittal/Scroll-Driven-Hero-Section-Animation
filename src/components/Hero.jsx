import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import car from "../assets/car.png";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const pinRef = useRef(null);
  const carRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const screenW = window.innerWidth;
    const endX = screenW + 400;
    const startX = -400;
    const textWidth = textRef.current.offsetWidth;
    const textLeft = textRef.current.getBoundingClientRect().left;

    gsap.set(carRef.current, { x: startX });
    gsap.set(textRef.current, { clipPath: `inset(0 ${textWidth}px 0 0)` });
    gsap.set([".stat1", ".stat2", ".stat3", ".stat4"], { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinRef.current,
        start: "top top",
        end: "+=4000",
        scrub: 1,
        pin: true,
        pinSpacing: true,
      },
    });

    // Car moves + text reveals in sync via onUpdate
    tl.to(carRef.current, {
      x: endX,
      duration: 5,
      ease: "none",
      onUpdate: function () {
        const carX = gsap.getProperty(carRef.current, "x");
        const carRightEdge = carX + carRef.current.offsetWidth;
        const revealed = carRightEdge - textLeft;
        const hideFromRight = Math.max(0, textWidth - revealed);
        textRef.current.style.clipPath = `inset(0 ${hideFromRight}px 0 0)`;
      },
    }, 0);

    // All stats appear one by one and NEVER disappear
    tl.to(".stat1", { opacity: 1, duration: 0.5 }, 1.5);
    tl.to(".stat2", { opacity: 1, duration: 0.5 }, 2.0);
    tl.to(".stat3", { opacity: 1, duration: 0.5 }, 3.3);
    tl.to(".stat4", { opacity: 1, duration: 0.5 }, 3.8);

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div
      ref={pinRef}
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
      }}
    >
      {/* Green left strip */}
      <div style={{ position: "absolute", top: "37%", left: 0, width: "50%", height: "26%", backgroundColor: "#4ade80", zIndex: 1 }} />

      {/* Dark right strip */}
      <div style={{ position: "absolute", top: "37%", right: 0, width: "50%", height: "26%", backgroundColor: "#111", zIndex: 1 }} />

      {/* WELCOME — revealed by car */}
      <h1
        ref={textRef}
        style={{
          position: "absolute",
          top: "37%", left: "3%",
          height: "26%",
          display: "flex", alignItems: "center",
          fontSize: "clamp(3rem, 8vw, 7rem)",
          fontWeight: 900, color: "#000",
          whiteSpace: "nowrap", margin: 0,
          zIndex: 2,
        }}
      >
        WELCOME
      </h1>

      {/* Car */}
      <img
        ref={carRef}
        src={car}
        alt="car"
        style={{
          position: "absolute",
          top: "37%", left: 0,
          height: "26%", width: "auto",
          zIndex: 5,
        }}
      />

      {/* Stat 1 — top right lime */}
      <div className="stat1" style={{
        position: "absolute", top: "4%", right: "22%",
        opacity: 0, backgroundColor: "#a3e635", color: "#000",
        padding: "1.2rem 2rem", borderRadius: "0.8rem",
        minWidth: "220px", zIndex: 10,
      }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>58%</h2>
        <p style={{ marginTop: "0.3rem", fontSize: "0.9rem" }}>Increase in pick up point use</p>
      </div>

      {/* Stat 2 — bottom left blue */}
      <div className="stat2" style={{
        position: "absolute", bottom: "4%", left: "40%",
        opacity: 0, backgroundColor: "#7dd3fc", color: "#000",
        padding: "1.2rem 2rem", borderRadius: "0.8rem",
        minWidth: "220px", zIndex: 10,
      }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>23%</h2>
        <p style={{ marginTop: "0.3rem", fontSize: "0.9rem" }}>Decreased in customer phone calls</p>
      </div>

      {/* Stat 3 — top far right dark */}
      <div className="stat3" style={{
        position: "absolute", top: "4%", right: "3%",
        opacity: 0, backgroundColor: "#333", color: "#fff",
        padding: "1.2rem 2rem", borderRadius: "0.8rem",
        minWidth: "220px", zIndex: 10,
      }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>27%</h2>
        <p style={{ marginTop: "0.3rem", fontSize: "0.9rem", color: "#ccc" }}>Increase in pick up point use</p>
      </div>

      {/* Stat 4 — bottom right orange */}
      <div className="stat4" style={{
        position: "absolute", bottom: "4%", left: "62%",
        opacity: 0, backgroundColor: "#f97316", color: "#000",
        padding: "1.2rem 2rem", borderRadius: "0.8rem",
        minWidth: "220px", zIndex: 10,
      }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>40%</h2>
        <p style={{ marginTop: "0.3rem", fontSize: "0.9rem" }}>Improved overall efficiency</p>
      </div>
    </div>
  );
}