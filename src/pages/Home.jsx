import React, { useState } from "react";
import PaperPlane from "../components/PaperPlane";

export default function Home() {
    const [theme, setTheme] = useState({
        bg: "from-sky-100 via-blue-50 to-white",
        accent: "text-sky-500", // Default Shark Theme
    });

    return (
        <div
            className={`min-h-screen w-full flex flex-col items-center justify-between py-12 bg-gradient-to-br ${theme.bg} transition-colors duration-1000 ease-in-out relative overflow-hidden font-primary`}
        >
            {/* Global Noise Overlay */}
            <div
                className="pointer-events-none absolute inset-0 z-50 opacity-[0.06] mix-blend-multiply"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            ></div>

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

            {/* Main Content */}
            <div className="z-10 flex-grow flex flex-col items-center justify-center relative w-full">
                {/* Big Cursive Title */}
                <h1
                    className={`text-6xl md:text-[6rem] leading-none font-[OceanTrace] text-center ${theme.accent} transition-colors duration-1000 opacity-90 drop-shadow-sm select-none z-0 -mt-6`}
                >
                    origami: paper folding art
                </h1>

                {/* The Origami Object */}
                <div className="transform scale-125 md:scale-150 relative z-20 -mt-6 md:-mt-12 pt-8">
                    <PaperPlane onShapeChange={setTheme} />
                </div>
            </div>

            {/* Footer */}
            <div className="z-10 w-full flex justify-between items-end px-8 md:px-16 font-semibold tracking-widest text-slate-800 uppercase font-primary">
                <span>Contact Us.</span>
                {/* Description Text */}
                <p className="text-[10px] md:text-sm text-center w-2/5 text-slate-500  font-primary font-semibold mt-8 ">
                    Origami is a paper-folding art where birds, animals, and
                    creative shapes are created using simple folds. It is a fun,
                    calming, and creative activity that transforms an ordinary
                    piece of paper into a work of art.
                </p>
                <span>Sound On/Off</span>
            </div>
        </div>
    );
}
