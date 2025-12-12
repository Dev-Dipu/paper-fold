import React, { useState } from "react";
import PaperPlane from "../components/PaperPlane";

export default function Home() {
    const [theme, setTheme] = useState({
        bg: "from-sky-200 via-blue-100 to-white",
        accent: "text-sky-600", // Default Shark Theme
    });

    return (
        <div
            className={`min-h-screen w-full flex flex-col items-center justify-between py-12 bg-gradient-to-br ${theme.bg} transition-colors duration-1000 ease-in-out overflow-hidden relative font-cursive`}
        >
            {/* Top Header */}
            <div className="z-10 w-full flex justify-between items-center px-8 md:px-16 text-xs md:text-sm font-bold tracking-widest text-slate-500 uppercase">
                <span>99%</span>
                <span className="font-cursive text-2xl text-slate-800 tracking-normal">
                    Origami
                </span>
                <span>Home / Works / About</span>
            </div>

            {/* Main Content */}
            <div className="z-10 flex-grow flex flex-col items-center justify-center relative">
                {/* Big Cursive Title */}
                <h1
                    className={`text-5xl md:text-7xl lg:text-8xl font-cursive text-center mb-0 ${theme.accent} transition-colors duration-1000 opacity-90 drop-shadow-sm`}
                >
                    origami: paper folding art
                </h1>

                {/* The Origami Object */}
                <div className="transform scale-125 md:scale-150 mt-[-20px]">
                    <PaperPlane onShapeChange={setTheme} />
                </div>

                {/* Description Text */}
                <p className="mt-8 text-[10px] md:text-xs text-center max-w-md text-slate-500 leading-relaxed uppercase tracking-wide px-4">
                    Origami ek paper-folding art hai jisme simple folds se
                    birds, animals aur creative shapes banaye jaate hain. Ye
                    fun, calming aur creative activity hai jo ek normal paper ko
                    art piece bana deti hai.
                </p>
            </div>

            {/* Footer */}
            <div className="z-10 w-full flex justify-between items-center px-8 md:px-16 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span>Contact Us.</span>
                <span>Sound On/Off</span>
            </div>
        </div>
    );
}
