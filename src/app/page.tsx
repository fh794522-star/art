"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fireworksRef = useRef<HTMLCanvasElement>(null);
  const cometsRef = useRef<HTMLCanvasElement>(null);
  const glitterRef = useRef<HTMLCanvasElement>(null);
  const projectGlitterRef = useRef<HTMLCanvasElement>(null);

  const [slideIndex, setSlideIndex] = useState(0);
  const slides = [
    "Welcome to my magical world!",
    "Discover creativity & innovation.",
    "Explore interactive designs.",
    "Step into a realm of colors & sparkles.",
    "Experience AI-powered solutions."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // ===== Stars =====
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: { x: number; y: number; r: number; dx: number; dy: number }[] = [];
    const starCount = 150;
    const initStars = () => {
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3
      }));
    };
    const animateStars = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      stars.forEach((star) => {
        star.x += star.dx;
        star.y += star.dy;
        if (star.x < 0 || star.x > window.innerWidth) star.dx *= -1;
        if (star.y < 0 || star.y > window.innerHeight) star.dy *= -1;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#fff";
        ctx.fill();
      });
      requestAnimationFrame(animateStars);
    };
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
    animateStars();

    // ===== Fireworks =====
    const fCanvas = fireworksRef.current;
    if (!fCanvas) return;
    const fCtx = fCanvas.getContext("2d");
    if (!fCtx) return;

    let fireworks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    const createFirework = (x: number, y: number) => {
      const colors = ["#ff0", "#f0f", "#0ff", "#ff5733", "#33ff57", "#ff0000"];
      for (let i = 0; i < 30; i++) {
        fireworks.push({
          x, y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          life: 50 + Math.random() * 30,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };
    const animateFireworks = () => {
      fCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      fireworks.forEach((fw, index) => {
        fw.x += fw.vx;
        fw.y += fw.vy;
        fw.life -= 1;
        fCtx.beginPath();
        fCtx.arc(fw.x, fw.y, 2, 0, Math.PI * 2);
        fCtx.fillStyle = fw.color;
        fCtx.fill();
        if (fw.life <= 0) fireworks.splice(index, 1);
      });
      requestAnimationFrame(animateFireworks);
    };
    fCanvas.width = window.innerWidth;
    fCanvas.height = window.innerHeight;
    animateFireworks();
    fCanvas.addEventListener("click", (e) => createFirework(e.clientX, e.clientY));

    // ===== Shooting Comets =====
    const cCanvas = cometsRef.current;
    if (!cCanvas) return;
    const cCtx = cCanvas.getContext("2d");
    if (!cCtx) return;

    let comets: { x: number; y: number; length: number; speed: number; angle: number }[] = [];
    const createComet = () => {
      comets.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 0.5,
        length: 50 + Math.random() * 50,
        speed: 4 + Math.random() * 3,
        angle: Math.random() * 0.2 + 0.1
      });
    };
    const animateComets = () => {
      cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      comets.forEach((comet, index) => {
        cCtx.beginPath();
        cCtx.moveTo(comet.x, comet.y);
        cCtx.lineTo(comet.x - comet.length * comet.angle, comet.y + comet.length);
        cCtx.strokeStyle = "white";
        cCtx.lineWidth = 2;
        cCtx.shadowBlur = 15;
        cCtx.shadowColor = "#fff";
        cCtx.stroke();
        comet.x += comet.speed;
        comet.y += comet.speed * comet.angle;
        if (comet.x > window.innerWidth || comet.y > window.innerHeight) comets.splice(index, 1);
      });
      requestAnimationFrame(animateComets);
    };
    setInterval(createComet, 3000);
    cCanvas.width = window.innerWidth;
    cCanvas.height = window.innerHeight;
    animateComets();

    // ===== Glitter Trails on Cursor =====
    const gCanvas = glitterRef.current;
    if (!gCanvas) return;
    const gCtx = gCanvas.getContext("2d");
    if (!gCtx) return;

    let glitters: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    const animateGlitters = () => {
      gCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      glitters.forEach((g, i) => {
        g.x += g.vx;
        g.y += g.vy;
        g.life -= 1;
        gCtx.beginPath();
        gCtx.arc(g.x, g.y, 2, 0, Math.PI * 2);
        gCtx.fillStyle = g.color;
        gCtx.fill();
        if (g.life <= 0) glitters.splice(i, 1);
      });
      requestAnimationFrame(animateGlitters);
    };
    gCanvas.width = window.innerWidth;
    gCanvas.height = window.innerHeight;
    animateGlitters();
    const handleMouseMove = (e: MouseEvent) => {
      const colors = ["#ff0", "#f0f", "#0ff", "#ff5733", "#33ff57", "#fff"];
      for (let i = 0; i < 3; i++) {
        glitters.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          life: 20 + Math.random() * 10,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    // ===== Resize handler =====
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cCanvas.width = window.innerWidth;
      cCanvas.height = window.innerHeight;
      fCanvas.width = window.innerWidth;
      fCanvas.height = window.innerHeight;
      gCanvas.width = window.innerWidth;
      gCanvas.height = window.innerHeight;
      initStars();
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="min-h-screen text-white overflow-hidden relative">

      {/* ===== Background Canvases ===== */}
      <canvas ref={canvasRef} className="absolute inset-0 -z-50" />
      <canvas ref={cometsRef} className="absolute inset-0 -z-45" />
      <canvas ref={fireworksRef} className="absolute inset-0 -z-40" />
      <canvas ref={glitterRef} className="absolute inset-0 -z-35 pointer-events-none" />
      <div className="absolute inset-0 -z-60 bg-linear-to-br from-yellow-400 via-blue-500 to-silver-300 animate-gradient" />

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-10 py-5 backdrop-blur-md bg-white/20 shadow-lg z-50">
        <h1 className="text-2xl font-bold tracking-widest text-glow">Alishba Fatima</h1>
        <ul className="flex gap-6 text-lg">
          <li><a href="#home" className="hover:text-yellow-200">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-200">About</a></li>
          <li><a href="#projects" className="hover:text-yellow-200">Projects</a></li>
          <li><a href="#ai-agent" className="hover:text-yellow-200">AI Agent</a></li>
          <li><a href="#ai-solution" className="hover:text-yellow-200">AI Solution</a></li>
          <li><a href="#contact" className="hover:text-yellow-200">Contact</a></li>
        </ul>
      </nav>

      {/* ===== Sections with Magic ===== */}
      {/* Home */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl">
          <Image src="/af.jpg" alt="Profile" fill className="object-cover" />
        </div>
        <h2 className="text-5xl font-extrabold drop-shadow-lg text-glow animate-glow">{slides[slideIndex]}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/90">Step into a magical digital realm where creativity meets innovation. Explore my work, AI experiments, and interactive experiences designed to amaze.</p>
      </section>

      {/* About */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center text-center px-6 opacity-0 animate-fadeIn">
        <h2 className="text-4xl font-bold mb-6 text-glow">About Me</h2>
        <p className="max-w-3xl text-white/90 text-lg">
          I am Alishba Fatima, a creative web developer and AI enthusiast. My passion is to combine magic with technology. I design interfaces with stars, sparkles, gradients, and animations to transport users into a digital dream. With Next.js, Tailwind CSS, and AI tools, I build interactive, engaging, and highly aesthetic websites. Each project tells a story, blending creativity and functionality to give users a magical experience.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="min-h-screen flex flex-col justify-center items-center px-6 opacity-0 animate-fadeIn delay-100">
        <h2 className="text-4xl font-bold mb-10 text-glow">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Project One", desc: "A colorful portfolio website with magical animations and interactive slide effects." },
            { title: "Project Two", desc: "AI-powered landing page with user personalization and dynamic visuals." },
            { title: "Project Three", desc: "Next.js web app integrating real-time data and immersive experiences." }
          ].map((p, i) => (
            <div key={i} className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl hover:scale-105 transition hover:shadow-2xl hover:bg-white/30 cursor-pointer">
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/90">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Agent */}
      <section id="ai-agent" className="min-h-screen flex flex-col justify-center items-center px-6 opacity-0 animate-fadeIn delay-200">
        <h2 className="text-4xl font-bold mb-4 text-glow">AI Agent</h2>
        <p className="max-w-3xl text-white/90 text-lg text-center">
          My AI Agent demonstrates an interactive assistant integrated into the website. It answers user queries, provides guidance, and enhances engagement with smart, magical responses.
        </p>
      </section>

      {/* AI Solution */}
      <section id="ai-solution" className="min-h-screen flex flex-col justify-center items-center px-6 opacity-0 animate-fadeIn delay-300">
        <h2 className="text-4xl font-bold mb-4 text-glow">AI Solution</h2>
        <p className="max-w-3xl text-white/90 text-lg text-center">
          AI solutions include predictive models, chatbots, smart recommendations, and interactive simulations. These features add a magical, futuristic layer to digital experiences.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-6 opacity-0 animate-fadeIn delay-400">
        <h2 className="text-4xl font-bold mb-4 text-glow">Contact Me</h2>
        <p className="mb-6 text-center">Let's create something magical together ✨. Reach out to discuss ideas, collaborations, or projects!</p>
        <form className="flex flex-col gap-4 w-full max-w-md">
          <input type="text" placeholder="Your Name" className="p-3 rounded-lg text-black hover:shadow-lg hover:scale-105 transition" />
          <input type="email" placeholder="Your Email" className="p-3 rounded-lg text-black hover:shadow-lg hover:scale-105 transition" />
          <textarea placeholder="Your Message" className="p-3 rounded-lg text-black hover:shadow-lg hover:scale-105 transition" />
          <button className="bg-black/80 hover:bg-black text-white py-3 rounded-lg transition hover:scale-105 hover:shadow-xl">Send Message</button>
        </form>
      </section>

      <style jsx>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(20px);} to { opacity:1; transform:translateY(0);} }
        @keyframes gradientMove { 0% { background-position:0% 50%; } 50% { background-position:100% 50%; } 100% { background-position:0% 50%; } }
        @keyframes glow { 0% { text-shadow:0 0 5px #fff,0 0 10px #ff0,0 0 15px #f0f,0 0 20px #0ff;} 50% { text-shadow:0 0 15px #fff,0 0 25px #ff0,0 0 35px #f0f,0 0 45px #0ff;} 100% { text-shadow:0 0 5px #fff,0 0 10px #ff0,0 0 15px #f0f,0 0 20px #0ff;} }
        .animate-fadeIn { animation:fadeIn 1.2s forwards; }
        .animate-gradient { background-size:400% 400%; animation:gradientMove 12s ease infinite; }
        .animate-glow { animation:glow 2s infinite; }
        .delay-100 { animation-delay:0.3s; }
        .delay-200 { animation-delay:0.6s; }
        .delay-300 { animation-delay:0.9s; }
        .delay-400 { animation-delay:1.2s; }
      `}</style>
    </main>
  );
}
