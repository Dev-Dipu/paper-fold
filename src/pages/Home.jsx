import React, { useState } from "react";
import PaperPlane from "../components/PaperPlane";

export default function Home() {
    const [theme, setTheme] = useState({
        bg: "from-sky-200 via-blue-100 to-white",
        accent: "text-sky-600", // Default Shark Theme
    });

    return (
        <div
            className={`min-h-screen w-full flex flex-col items-center justify-between py-12 bg-gradient-to-br ${theme.bg} transition-colors duration-1000 ease-in-out relative overflow-hidden font-primary`}
        >
            {/* Global Noise Overlay */}
            <div
                className="pointer-events-none absolute inset-0 z-50 opacity-[0.09] mix-blend-multiply"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            ></div>

            {/* Top Header */}
            <div className="z-10 w-full flex justify-between items-center px-8 md:px-16 text-xs md:text-sm font-bold tracking-widest text-slate-500 uppercase relative">
                <span className="w-32">99%</span>
                <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 font-cursive text-3xl text-slate-800 tracking-normal lowercase">
                    Origami
                </span>
                <span className=" text-right">Home / Works / About</span>
            </div>

            {/* Main Content */}
            <div className="z-10 flex-grow flex flex-col items-center justify-center relative w-full">
                {/* Big Cursive Title */}
                <h1
                    className={`text-6xl md:text-8xl lg:text-9xl font-cursive text-center mb-[-10px] ${theme.accent} transition-colors duration-1000 opacity-90 drop-shadow-sm select-none`}
                >
                    origami: paper folding art
                </h1>

                {/* The Origami Object */}
                <div className="transform scale-125 md:scale-150 relative z-20  mt-32">
                    <PaperPlane onShapeChange={setTheme} />
                </div>

                {/* Description Text */}
                <p className="hidden text-[10px] md:text-xs text-center max-w-md text-slate-500 leading-relaxed uppercase tracking-widest px-4 font-primary font-medium">
                    Origami ek paper-folding art hai jisme simple folds se
                    birds, animals aur creative shapes banaye jaate hain. Ye
                    fun, calming aur creative activity hai jo ek normal paper ko
                    art piece bana deti hai.
                </p>
            </div>

            {/* Footer */}
            <div className="z-10 w-full flex justify-between items-center px-8 md:px-16 text-xs font-bold tracking-widest text-slate-800 uppercase font-primary">
                <span>Contact Us.</span>
                <span>Sound On/Off</span>
            </div>
        </div>
    );
}
