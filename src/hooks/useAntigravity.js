import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useAntigravity(ref) {
    const tl = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        tl.current = gsap.timeline({ repeat: -1, yoyo: true }).to(ref.current, {
            y: -10,
            rotation: 2,
            duration: 1.8,
            ease: "sine.inOut",
        });

        return () => tl.current?.kill();
    }, [ref]);

    return tl;
}
