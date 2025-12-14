import React, { useState, useRef } from "react";
import PaperPlane from "../components/PaperPlane";

export default function Home() {
    const [theme, setTheme] = useState({
        bg: "from-sky-100 via-blue-50 to-white",
        accent: "text-sky-500",
    });

    const paperPlaneRef = useRef(null);

    const handleButtonClick = () => {
        paperPlaneRef.current?.changeShape();
    };

    return (
        <div
            className={`min-h-screen w-full flex flex-col items-center justify-between py-12 bg-gradient-to-br ${theme.bg} transition-colors duration-1000 ease-in-out relative overflow-hidden font-primary`}
        >
            {/* 🔹 WHITE VIGNETTE / EDGE FADE OVERLAY */}
            {/* Center radial vignette */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(
                            ellipse at center,
                            rgba(255,255,255,0) 40%,
                            rgba(255, 255, 255, 0.7) 100%
                        )
                    `,
                }}
            />
            
            {/* Top edge fade */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            to bottom,
                            rgba(255,255,255,0.6) 0%,
                            rgba(255,255,255,0) 15%
                        )
                    `,
                }}
            />
            
            {/* Bottom edge fade */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            to top,
                            rgba(255,255,255,0.6) 0%,
                            rgba(255,255,255,0) 15%
                        )
                    `,
                }}
            />
            
            {/* Left edge fade */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            to right,
                            rgba(255,255,255,0.6) 0%,
                            rgba(255,255,255,0) 10%
                        )
                    `,
                }}
            />
            
            {/* Right edge fade */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            to left,
                            rgba(255,255,255,0.6) 0%,
                            rgba(255,255,255,0) 10%
                        )
                    `,
                }}
            />

            {/* Top Header */}
            <div className="z-10 w-full flex justify-between items-center px-8 md:px-16 font-semibold tracking-widest text-zinc-600 uppercase relative">
                <span className="w-32">99%</span>
                <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 font-[OceanTrace] text-4xl text-slate-900 font-thin tracking-normal lowercase">
                    Origami
                </span>
                <span className="text-right">
                    <span className="text-zinc-800">Home</span> / Works / About
                </span>
            </div>

            {/* Text Layer */}
            <div className="absolute inset-0 flex items-start justify-center z-10 pointer-events-none pt-38">
                <h1
                    className={`text-6xl md:text-[6rem] leading-none font-[OceanTrace] text-center ${theme.accent} transition-colors duration-1000 opacity-90 drop-shadow-sm select-none`}
                >
                    origami: paper folding art
                </h1>
            </div>

            {/* Origami Layer */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="transform scale-125 md:scale-150 pt-8 pointer-events-auto">
                    <PaperPlane ref={paperPlaneRef} onShapeChange={setTheme} />
                </div>
            </div>

            {/* Button Layer */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                <div className="transform scale-125 md:scale-150 mt-[40rem] pointer-events-auto">
                    <button
                        onClick={handleButtonClick}
                        className="group relative px-6 py-2 cursor-pointer rounded-md overflow-hidden transition-all duration-500 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_25px_-4px_rgba(0,0,0,0.15)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-sky-50/90 to-white/90 backdrop-blur-xl border border-white/80 transition-all duration-500" />
                        <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(255,255,255,0.8)]" />
                        <span className="relative z-10 text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] group-hover:text-slate-700 transition-colors duration-300">
                            Change Shape
                        </span>
                    </button>
                </div>
            </div>

            <div className="flex-grow"></div>

            {/* Footer */}
            <div className="z-10 w-full flex justify-between items-end px-8 md:px-16 font-semibold tracking-widest text-slate-800 uppercase font-primary">
                <span>Contact Us.</span>
                <p className="text-[14px] md:text-[14px] text-center w-2/5 text-slate-500 font-normal normal-case tracking-normal mb-6">
                    origami is a paper-folding art where birds, animals, and creative shapes are created using simple folds. it is a fun, calming, and creative activity that transforms an ordinary piece of paper into a work of art.
                </p>
                <span>Sound On/Off</span>
            </div>
        </div>
    );
}
