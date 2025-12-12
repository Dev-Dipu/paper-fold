import React, { useState, useRef, useEffect } from "react";
import { interpolate } from "flubber";
import gsap from "gsap";
import { shapes, shapeThemes } from "./ShapePaths";
import { useAntigravity } from "../hooks/useAntigravity";

export default function PaperPlane({ onShapeChange }) {
    const [shapeIndex, setShapeIndex] = useState(0);

    // Refs for our polygons. We use a dynamic array based on data length.
    const polyRefs = useRef([]);
    const wrapperRef = useRef(null);
    const tlRef = useRef(null);

    // Antigravity hook
    const gravityTl = useAntigravity(wrapperRef);

    // Initial Render Setup
    useEffect(() => {
        const currentPolys = shapes[0]; // Start with Shark
        currentPolys.forEach((poly, i) => {
            if (polyRefs.current[i]) {
                polyRefs.current[i].setAttribute("d", poly.d);
                polyRefs.current[i].setAttribute("fill", poly.fill);
            }
        });
        // Notify parent of initial theme
        if (onShapeChange) onShapeChange(shapeThemes[0]);
    }, []);

    const changeShape = () => {
        if (tlRef.current && tlRef.current.isActive()) return;

        // Sequence: 0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 0...
        // Shark -> Flat -> Bird -> Flat -> Fox -> Flat -> Shark...
        const nextIndex = (shapeIndex + 1) % shapes.length;
        // However, we want to jump 2 steps (Shark -> Flat(auto) -> Fox) if we want "Next Animal"
        // But the shapes array already includes Flats in between: [Shark, Flat, Bird, Flat, Fox, Flat]
        // So we just go to nextIndex (Flat), then automatically to nextIndex+1 (Animal)?
        // Actually, let's keep it simple: Button click triggers Morph to Next Animal via Flat.

        let targetIndex = (shapeIndex + 2) % shapes.length;
        let flatIndex = (shapeIndex + 1) % shapes.length;

        // If currently on Flat (odd index), this logic might desync, but we assume we start on Animal(0).

        const currentData = shapes[shapeIndex];
        const flatData = shapes[flatIndex];
        const targetData = shapes[targetIndex];

        // Ensure we have data for all polys, fallback to 0 if length mismatch
        const getPoly = (arr, i) => arr[i] || arr[0];

        // Notify parent immediately for BG change
        if (onShapeChange) {
            onShapeChange(shapeThemes[targetIndex]);
        }

        // 1. Pause Float
        gravityTl.current.pause();

        // Reset rotation
        gsap.to(wrapperRef.current, { rotation: 0, y: 0, duration: 0.5 });

        // 2. Prepare Interpolators for ALL polygons
        const interpolators = currentData.map((poly, i) => {
            const flatPoly = getPoly(flatData, i);
            const targetPoly = getPoly(targetData, i);

            return {
                toFlat: interpolate(poly.d, flatPoly.d, {
                    maxSegmentLength: 2,
                }),
                toNext: interpolate(flatPoly.d, targetPoly.d, {
                    maxSegmentLength: 2,
                }),
                currColor: poly.fill,
                flatColor: flatPoly.fill,
                nextColor: targetPoly.fill,
            };
        });

        tlRef.current = gsap.timeline({
            onComplete: () => {
                setShapeIndex(targetIndex);
                gravityTl.current.resume();
            },
        });

        // --- Phase 1: Unfold to Flat ---
        const p1 = { t: 0 };
        tlRef.current.to(p1, {
            t: 1,
            duration: 0.8,
            ease: "power2.inOut",
            onUpdate: () => {
                interpolators.forEach((interp, i) => {
                    if (polyRefs.current[i]) {
                        polyRefs.current[i].setAttribute(
                            "d",
                            interp.toFlat(p1.t)
                        );
                    }
                });
            },
        });

        // Parallel Color Tween Phase 1
        interpolators.forEach((interp, i) => {
            if (polyRefs.current[i]) {
                gsap.to(
                    polyRefs.current[i],
                    {
                        fill: interp.flatColor,
                        duration: 0.8,
                        ease: "power2.inOut",
                    },
                    0
                );
            }
        });

        // Tiny pause
        tlRef.current.to({}, { duration: 0.05 });

        // --- Phase 2: Refold to Target ---
        const p2 = { t: 0 };
        tlRef.current.to(p2, {
            t: 1,
            duration: 1.0,
            ease: "back.out(1.2)", // Nice satisfying pop
            onUpdate: () => {
                interpolators.forEach((interp, i) => {
                    if (polyRefs.current[i]) {
                        polyRefs.current[i].setAttribute(
                            "d",
                            interp.toNext(p2.t)
                        );
                    }
                });
            },
        });

        // Parallel Color Tween Phase 2
        const phase2Start = 0.85;
        interpolators.forEach((interp, i) => {
            if (polyRefs.current[i]) {
                gsap.to(
                    polyRefs.current[i],
                    {
                        fill: interp.nextColor,
                        duration: 1.0,
                        ease: "power2.out",
                    },
                    phase2Start
                );
            }
        });
    };

    return (
        <div className="flex flex-col items-center gap-16">
            <div
                ref={wrapperRef}
                className="relative w-96 h-96 flex items-center justify-center will-change-transform"
            >
                <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full overflow-visible"
                    style={{ filter: "url(#grain)" }} // Apply texture
                >
                    {/* Filter Definition */}
                    <defs>
                        <filter id="grain">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.85"
                                numOctaves="3"
                                stitchTiles="stitch"
                            />
                            <feColorMatrix type="saturate" values="0" />
                            <feComponentTransfer>
                                <feFuncA type="linear" slope="0.3" />{" "}
                                {/* Reduced opacity of grain */}
                            </feComponentTransfer>
                            <feComposite operator="in" in2="SourceGraphic" />{" "}
                            {/* Grain ONLY inside shape */}
                            <feComposite
                                operator="over"
                                in2="SourceGraphic"
                            />{" "}
                            {/* Blend on top */}
                        </filter>
                    </defs>

                    {/* Shadow Layer */}
                    <ellipse
                        cx="100"
                        cy="180"
                        rx="70"
                        ry="15"
                        className="fill-black opacity-10 blur-xl transition-all duration-700"
                    />

                    {/* Polygon Mesh Group */}
                    <g
                        className="cursor-pointer hover:scale-105 transition-transform duration-500 ease-out"
                        onClick={changeShape}
                    >
                        {/* We render dynamic number of polygons based on data length */}
                        {Array.from({ length: shapes[0].length }).map(
                            (_, i) => (
                                <path
                                    key={i}
                                    ref={(el) => (polyRefs.current[i] = el)}
                                    stroke="rgba(255,255,255,0.4)" // Subtle crease lines
                                    strokeWidth="0.5"
                                    strokeLinejoin="round"
                                    className="transition-all"
                                />
                            )
                        )}
                    </g>
                </svg>
            </div>

            {/* Button is handled by Home usually */}
            <button
                onClick={changeShape}
                className="px-8 py-3 text-sm tracking-widest uppercase font-semibold
                           bg-white/40 backdrop-blur-md border border-white/40 
                           text-slate-700 rounded-sm shadow-xl 
                           hover:bg-white/60 hover:scale-105 active:scale-95 
                           transition-all duration-300"
            >
                Change Shape
            </button>
        </div>
    );
}
