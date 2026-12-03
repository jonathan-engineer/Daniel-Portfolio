"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
    "a, button, input, textarea, select, label, [role='button'], .cursor-pointer";

const TABLET_BREAKPOINT = 1024;

function isInteractiveTarget(target: EventTarget | null) {
    return !!(target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR);
}

export default function CustomCursor() {
    const [mounted, setMounted] = useState(false);
    const [hideSystemCursor, setHideSystemCursor] = useState(false);
    const [isCompactScreen, setIsCompactScreen] = useState(false);
    const [isTouchPointer, setIsTouchPointer] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isInteractive, setIsInteractive] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = isTouchPointer
        ? { damping: 35, stiffness: 800, mass: 0.15 }
        : { damping: 30, stiffness: 500, mass: 0.2 };

    const ringSpringConfig = isTouchPointer
        ? { damping: 28, stiffness: 500, mass: 0.2 }
        : { damping: 22, stiffness: 180, mass: 0.6 };

    const dotX = useSpring(cursorX, springConfig);
    const dotY = useSpring(cursorY, springConfig);
    const ringX = useSpring(cursorX, ringSpringConfig);
    const ringY = useSpring(cursorY, ringSpringConfig);

    useEffect(() => {
        setMounted(true);

        const mediaQuery = window.matchMedia(
            `(max-width: ${TABLET_BREAKPOINT - 1}px)`
        );

        const updateScreenSize = () => {
            setIsCompactScreen(mediaQuery.matches);
        };

        updateScreenSize();
        mediaQuery.addEventListener("change", updateScreenSize);

        return () => mediaQuery.removeEventListener("change", updateScreenSize);
    }, []);

    useEffect(() => {
        let hideTimeout: ReturnType<typeof setTimeout> | undefined;

        const updatePosition = (
            x: number,
            y: number,
            pointerType: string,
            target: EventTarget | null
        ) => {
            cursorX.set(x);
            cursorY.set(y);
            setIsVisible(true);
            setIsTouchPointer(pointerType === "touch");
            setHideSystemCursor(
                pointerType === "mouse" || pointerType === "pen"
            );
            setIsInteractive(isInteractiveTarget(target));
        };

        const clearHideTimeout = () => {
            if (hideTimeout) {
                clearTimeout(hideTimeout);
                hideTimeout = undefined;
            }
        };

        const onPointerMove = (event: PointerEvent) => {
            clearHideTimeout();
            updatePosition(
                event.clientX,
                event.clientY,
                event.pointerType,
                event.target
            );
        };

        const onPointerDown = (event: PointerEvent) => {
            clearHideTimeout();
            updatePosition(
                event.clientX,
                event.clientY,
                event.pointerType,
                event.target
            );
        };

        const onPointerUp = (event: PointerEvent) => {
            if (event.pointerType === "touch") {
                hideTimeout = setTimeout(() => {
                    setIsVisible(false);
                    setIsInteractive(false);
                }, 180);
            }
        };

        const onPointerLeave = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            setIsVisible(false);
            setIsInteractive(false);
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointerup", onPointerUp);
        document.documentElement.addEventListener(
            "pointerleave",
            onPointerLeave
        );

        return () => {
            clearHideTimeout();
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("pointerup", onPointerUp);
            document.documentElement.removeEventListener(
                "pointerleave",
                onPointerLeave
            );
        };
    }, [cursorX, cursorY]);

    useEffect(() => {
        if (hideSystemCursor) {
            document.body.classList.add("custom-cursor-active");
        } else {
            document.body.classList.remove("custom-cursor-active");
        }

        return () => document.body.classList.remove("custom-cursor-active");
    }, [hideSystemCursor]);

    if (!mounted) {
        return null;
    }

    const useLargeCursor = isCompactScreen || isTouchPointer;
    const ringSize = useLargeCursor ? "h-11 w-11" : "h-8 w-8";
    const dotSize = useLargeCursor ? "h-3 w-3" : "h-2 w-2";

    const cursor = (
        <>
            <motion.div
                aria-hidden
                className="pointer-events-none fixed top-0 left-0 z-[99999]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            >
                <motion.div
                    animate={{
                        scale: isInteractive ? 1.75 : 1,
                        opacity: isVisible ? 1 : 0,
                    }}
                    transition={{ duration: 0.15 }}
                    className={`${ringSize} rounded-full border-2 bg-violet-500/20 shadow-[0_0_24px_rgba(167,139,250,0.55)] ${
                        isInteractive
                            ? "border-orange-400"
                            : "border-violet-400"
                    }`}
                />
            </motion.div>

            <motion.div
                aria-hidden
                className="pointer-events-none fixed top-0 left-0 z-[99999]"
                style={{
                    x: dotX,
                    y: dotY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            >
                <motion.div
                    animate={{
                        scale: isInteractive ? 0.55 : 1,
                        opacity: isVisible ? 1 : 0,
                    }}
                    transition={{ duration: 0.15 }}
                    className={`${dotSize} rounded-full ${
                        isInteractive
                            ? "bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,1)]"
                            : "bg-violet-200 shadow-[0_0_10px_rgba(221,214,254,1)]"
                    }`}
                />
            </motion.div>
        </>
    );

    return createPortal(cursor, document.body);
}
