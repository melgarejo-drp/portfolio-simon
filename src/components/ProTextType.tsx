import * as React from "react";
import { motion } from "framer-motion";

export default function ProTextTypeEffect(props: any) {
    const {
        text,
        as: asTag,
        typingSpeed = 50,
        initialDelay = 0,
        pauseDuration = 2000,
        deletingSpeed = 30,
        loop = false,
        className,
        showCursor = true,
        hideCursorWhileTyping = false,
        cursorMode = "preset",
        cursorCharacterPreset = "|",
        customCursorCharacter = "|",
        cursorClassName,
        cursorBlinkDuration = 0.5,
        textColors = ["#EBEAE5"],
        cursorColorMode = "matchFirst",
        cursorCustomColor,
        variableSpeed,
        startOnVisible = true,
        reverseMode = false,
        sizingMode = "fixed",
        minFont = 18,
        maxFont = 64,
        fluidVw = 6,
        style,
        ...rest
    } = props;

    const textArray = React.useMemo(() => Array.isArray(text) ? text : [text ?? ""], [text]);
    const cursorChar = cursorMode === "custom" ? (customCursorCharacter?.length ? customCursorCharacter : "|") : cursorCharacterPreset;
    const [displayedText, setDisplayedText] = React.useState("");
    const [currentCharIndex, setCurrentCharIndex] = React.useState(0);
    const [isDeleting, setIsDeleting] = React.useState(false);
    const [currentTextIndex, setCurrentTextIndex] = React.useState(0);
    const [isVisible, setIsVisible] = React.useState(!startOnVisible);

    const containerRef = React.useRef<HTMLElement>(null);
    const As = asTag || "div";

    const getRandomSpeed = React.useCallback(() => {
        if (!variableSpeed) return typingSpeed;
        const { min, max } = variableSpeed;
        const lo = Math.max(0, Number(min) || 0);
        const hi = Math.max(lo, Number(max) || lo);
        return Math.random() * (hi - lo) + lo;
    }, [variableSpeed, typingSpeed]);

    React.useEffect(() => {
        if (!startOnVisible || !containerRef.current) return;
        const el = containerRef.current;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) setIsVisible(true);
            });
        }, { threshold: .1 });
        obs.observe(el);
        return () => obs.disconnect();
    }, [startOnVisible]);

    React.useEffect(() => {
        if (!isVisible) return;
        let timeout: any;
        const currentText = textArray[currentTextIndex] ?? "";
        const processed = reverseMode ? currentText.split("").reverse().join("") : currentText;

        const run = () => {
            if (isDeleting) {
                if (displayedText.length === 0) {
                    setIsDeleting(false);
                    if (currentTextIndex === textArray.length - 1 && !loop) return;
                    setCurrentTextIndex(i => (i + 1) % textArray.length);
                    setCurrentCharIndex(0);
                    timeout = setTimeout(() => { }, pauseDuration);
                } else {
                    timeout = setTimeout(() => {
                        setDisplayedText(prev => prev.slice(0, -1));
                    }, deletingSpeed);
                }
            } else {
                if (currentCharIndex < processed.length) {
                    timeout = setTimeout(() => {
                        setDisplayedText(prev => prev + processed[currentCharIndex]);
                        setCurrentCharIndex(i => i + 1);
                    }, variableSpeed ? getRandomSpeed() : typingSpeed);
                } else {
                    if (textArray.length > 1 && (loop || currentTextIndex < textArray.length - 1)) {
                        timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
                    } else {
                        // stop on last sentence; keep cursor blinking
                    }
                }
            }
        };

        if (currentCharIndex === 0 && !isDeleting && displayedText === "") {
            timeout = setTimeout(run, initialDelay);
        } else {
            run();
        }
        return () => timeout && clearTimeout(timeout);
    }, [isVisible, textArray, currentTextIndex, loop, currentCharIndex, displayedText, isDeleting, typingSpeed, deletingSpeed, pauseDuration, initialDelay, reverseMode, variableSpeed, getRandomSpeed]);

    const fluidStyle = sizingMode === "fluid" ? { fontSize: `clamp(${minFont}px, ${fluidVw}vw, ${maxFont}px)` } : {};
    const { clipOverflow = false } = props;
    const baseStyle = { display: "block", width: "100%", height: "100%", whiteSpace: "pre-wrap", overflow: clipOverflow ? "hidden" : "visible", textAlign: props.textAlign, ...style };
    const shouldHideCursor = hideCursorWhileTyping && (currentCharIndex < (textArray[currentTextIndex] ?? "").length || isDeleting);

    // Envolver el contenedor As con motion() para aceptar valores animados como titleColor
    const MotionContainer = motion(As as any);

    // Hack integrado nativo al componente Framer para inyectar un span especial al caracter guion
    const renderText = (str: string) => {
        if (str.includes(' - ')) {
            const parts = str.split(' - ');
            return (
                <>{parts[0]}{parts.length > 1 && <> <motion.span style={{ color: props.dashColor || "var(--color-green)" }}>-</motion.span> {parts[1]}</>}</>
            );
        }
        if (str.includes(' — ')) {
            const parts = str.split(' — ');
            return (
                <>{parts[0]}{parts.length > 1 && <> <motion.span style={{ color: props.dashColor || "var(--color-green)" }}>—</motion.span> {parts[1]}</>}</>
            );
        }
        return str;
    };

    return (
        <MotionContainer ref={containerRef} className={`text-type ${className || ""}`} style={baseStyle as any} {...rest}>
            <motion.span className="text-type__content" style={{ display: "inline", color: "inherit", ...props.font, ...fluidStyle }}>{renderText(displayedText)}</motion.span>
            {showCursor && !shouldHideCursor && <motion.span className={`text-type__cursor ${cursorClassName || ""}`} style={{ marginLeft: "0.25rem", display: "inline-block", color: cursorColorMode === "custom" && cursorCustomColor ? cursorCustomColor : "inherit", ...props.font, ...fluidStyle }} animate={{ opacity: [1, 0] }} transition={{ duration: cursorBlinkDuration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>{cursorChar}</motion.span>}
        </MotionContainer>
    );
}
