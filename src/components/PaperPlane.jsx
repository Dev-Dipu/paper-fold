"use client";

import React, { useState, useRef, useEffect } from "react";
import { interpolate } from "flubber";
import gsap from "gsap";
import { shapes, shapeThemes } from "./ShapePaths";
import { useAntigravity } from "../hooks/useAntigravity";

const CENTER = { x: 100, y: 100 };

// --- PHYSICS-BASED DELAY ---
function faceDelay(pathD) {
    const pts = pathD.match(/[-\d.]+/g).map(Number);
    let cx = 0,
        cy = 0;

    for (let i = 0; i < pts.length; i += 2) {
        cx += pts[i];
        cy += pts[i + 1];
    }

    cx /= pts.length / 2;
    cy /= pts.length / 2;

    const d = Math.hypot(cx - CENTER.x, cy - CENTER.y);
    return gsap.utils.mapRange(0, 140, 0, 0.25, d);
}

export default function PaperPlane({ onShapeChange }) {
    const [shapeIndex, setShapeIndex] = useState(0);

    const polyRefs = useRef([]);
    const wrapperRef = useRef(null);
    const tlRef = useRef(null);

    const gravityTl = useAntigravity(wrapperRef);

    // --- INIT ---
    useEffect(() => {
        shapes[0].forEach((p, i) => {
            polyRefs.current[i]?.setAttribute("d", p.d);
            polyRefs.current[i]?.setAttribute("fill", p.fill);
        });
        onShapeChange?.(shapeThemes[0]);
    }, []);

    const changeShape = () => {
        if (tlRef.current?.isActive()) return;

        const current = shapeIndex;
        const flat = (current + 1) % shapes.length;
        const next = (current + 2) % shapes.length;

        const A = shapes[current];
        const F = shapes[flat];
        const B = shapes[next];

        gravityTl.current.pause();
        onShapeChange?.(shapeThemes[next]);

        const interp = A.map((p, i) => ({
            toFlat: interpolate(p.d, F[i].d, { maxSegmentLength: 2 }),
            toNext: interpolate(F[i].d, B[i].d, { maxSegmentLength: 2 }),
            from: p,
            flat: F[i],
            next: B[i],
        }));

        const unfold = 0.9;
        const pause = 0.15;
        const refoldStart = unfold + pause;

        tlRef.current = gsap.timeline({
            onComplete: () => {
                setShapeIndex(next);
                gravityTl.current.resume();
            },
        });

        // --- CONTAINER FLATTEN ---
        tlRef.current.to(wrapperRef.current, {
            rotation: 18,
            scale: 0.88,
            duration: unfold,
            ease: "power2.inOut",
        });

        // --- CONTAINER POP ---
        tlRef.current.to(
            wrapperRef.current,
            {
                rotation: 0,
                scale: 1,
                duration: 1.2,
                ease: "elastic.out(1, 0.6)",
            },
            refoldStart
        );

        interp.forEach((it, i) => {
            const el = polyRefs.current[i];
            if (!el) return;

            const delay = faceDelay(it.from.d);

            // --- UNFOLD (NO ROTATION, NO SCALE) ---
            const p1 = { t: 0 };
            tlRef.current.to(
                p1,
                {
                    t: 1,
                    duration: unfold,
                    ease: "expo.inOut",
                    onUpdate: () => {
                        el.setAttribute("d", it.toFlat(p1.t));
                    },
                },
                delay
            );

            tlRef.current.to(
                el,
                { fill: it.flat.fill, duration: unfold },
                delay
            );

            // --- REFOLD ---
            const p2 = { t: 0 };
            tlRef.current.to(
                p2,
                {
                    t: 1,
                    duration: 1.2,
                    ease: "back.out(1.6)",
                    onUpdate: () => {
                        el.setAttribute("d", it.toNext(p2.t));
                    },
                },
                refoldStart + delay
            );

            tlRef.current.to(
                el,
                { fill: it.next.fill, duration: 1 },
                refoldStart + delay
            );
        });
    };

    return (
        <div className="flex flex-col items-center gap-16">
            <div ref={wrapperRef} className="w-96 h-96">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                    <ellipse
                        cx="100"
                        cy="180"
                        rx="70"
                        ry="14"
                        className="fill-black/10 blur-xl"
                    />

                    <g onClick={changeShape} className="cursor-pointer">
                        {Array.from({ length: shapes[0].length }).map(
                            (_, i) => (
                                <path
                                    key={i}
                                    ref={(el) => (polyRefs.current[i] = el)}
                                    stroke="rgba(255,255,255,0.18)"
                                    strokeWidth="1"
                                    vectorEffect="non-scaling-stroke"
                                    strokeLinejoin="round"
                                />
                            )
                        )}
                    </g>
                </svg>
            </div>

            <button
                onClick={changeShape}
                className="group relative px-10 py-4 absolute bottom-6 cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]"
            >
                {/* Glass/Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-50/40 via-sky-100/40 to-emerald-50/40 backdrop-blur-xl border border-white/60 transition-all duration-500 group-hover:bg-opacity-70 group-hover:border-white/80"></div>

                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(255,255,255,0.5)]"></div>

                {/* Text Content */}
                <span className="relative z-10 text-slate-600 font-bold uppercase tracking-[0.2em] text-sm group-hover:text-slate-800 transition-colors duration-300">
                    Change Shape
                </span>
            </button>
        </div>
    );
}
