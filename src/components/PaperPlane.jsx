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

        // Sequence: Current -> Flat -> Target
        // We ensure a distinct "Flat Paper" state in the middle.

        let targetIndex = (shapeIndex + 2) % shapes.length;
        let flatIndex = (shapeIndex + 1) % shapes.length;

        const currentData = shapes[shapeIndex];
        const flatData = shapes[flatIndex];
        const targetData = shapes[targetIndex];

        // Ensure we supply data if arrays differ in length
        const getPoly = (arr, i) => arr[i] || arr[0];

        // Notify parent immediately for BG change
        if (onShapeChange) {
            onShapeChange(shapeThemes[targetIndex]);
        }

        // 1. Pause Float
        gravityTl.current.pause();

        // 2. Prepare Interpolators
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

        // 3. Create Master Timeline
        tlRef.current = gsap.timeline({
            onComplete: () => {
                setShapeIndex(targetIndex);
                gravityTl.current.resume();
            },
        });

        // --- Container Dynamics ---
        // 1. Flattening: slight rotation, scale down slightly
        tlRef.current.to(
            wrapperRef.current,
            {
                rotation: 15, // Rotate as it unfolds
                scale: 0.9,
                duration: 0.8,
                ease: "power2.inOut",
            },
            0
        );

        // 2. The Pop Up: Rotate back, Scale up
        // Starts after flat state is reached
        tlRef.current.to(
            wrapperRef.current,
            {
                rotation: 0,
                scale: 1,
                duration: 1.0,
                ease: "elastic.out(1, 0.5)",
            },
            1.0
        ); // Starts at 1.0s (after slight pause)

        // --- Polygon Morphing ---
        // Stagger setup
        const polyProxies = currentData.map(() => ({ t: 0 }));

        // We calculate max durations to ensure sync
        const unfoldDuration = 0.8;
        const flatHold = 0.1; // Short pause at flat state
        const refoldStart = unfoldDuration + flatHold;

        interpolators.forEach((interp, i) => {
            if (!polyRefs.current[i]) return;

            // Smaller stagger for a more uniform "sheet" feel unfolding
            const stagger = Math.random() * 0.15;

            // --- Phase 1: Unfold to Flat ---
            const p1 = polyProxies[i];
            tlRef.current.to(
                p1,
                {
                    t: 1,
                    duration: unfoldDuration,
                    ease: "power2.inOut",
                    onUpdate: () => {
                        polyRefs.current[i].setAttribute(
                            "d",
                            interp.toFlat(p1.t)
                        );
                    },
                },
                stagger
            );

            tlRef.current.to(
                polyRefs.current[i],
                {
                    fill: interp.flatColor,
                    duration: unfoldDuration,
                    ease: "power2.inOut",
                },
                stagger
            );

            // --- Phase 2: Refold to Target ---
            // Distinct start time for all pieces after the flat phase
            const p2 = { t: 0 };

            tlRef.current.to(
                p2,
                {
                    t: 1,
                    duration: 1.1,
                    ease: "back.out(1.2)", // Springy pop up
                    onUpdate: () => {
                        if (polyRefs.current[i]) {
                            polyRefs.current[i].setAttribute(
                                "d",
                                interp.toNext(p2.t)
                            );
                        }
                    },
                },
                refoldStart + stagger
            ); // Apply stagger again for refolding

            tlRef.current.to(
                polyRefs.current[i],
                {
                    fill: interp.nextColor,
                    duration: 0.9,
                    ease: "power1.out",
                },
                refoldStart + stagger
            );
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
                    // Filter removed
                >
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
                className="px-8 py-3 -mt-20 text-sm tracking-widest uppercase font-semibold
                           bg-white/40 backdrop-blur-md border border-white/40 
                           text-slate-700 rounded-sm shadow-xl 
                           hover:bg-white/60 hover:scale-105 active:scale-95 
                           transition-all duration-300 cursor-pointer"
            >
                Change Shape
            </button>
        </div>
    );
}
