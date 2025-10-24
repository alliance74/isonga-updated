

import React, { useState, useEffect } from "react";

const phraseLines = [
  "WELCOME TO",
  "ISONGA PROGRAM PLATFORM",
  "where abilities meet opportunities",
];

const typingSpeed = 100;
const pauseBetweenLines = 700;
const pauseAfterPhrase = 2000;

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(["", "", ""]);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let timeoutId;

    if (isTyping) {
      if (charIndex < phraseLines[lineIndex].length) {
        timeoutId = setTimeout(() => {
          setDisplayedText((prev) => {
            const newText = [...prev];
            newText[lineIndex] = phraseLines[lineIndex].slice(0, charIndex + 1);
            return newText;
          });
          setCharIndex((prev) => prev + 1);
        }, typingSpeed);
      } else {
        if (lineIndex < phraseLines.length - 1) {
          setTimeout(() => {
            setLineIndex((prev) => prev + 1);
            setCharIndex(0);
          }, pauseBetweenLines);
        } else {
          setTimeout(() => {
            setIsTyping(false);
          }, pauseAfterPhrase);
        }
      }
    } else {
      if (charIndex > 0) {
        timeoutId = setTimeout(() => {
          setDisplayedText((prev) => {
            const newText = [...prev];
            newText[lineIndex] = phraseLines[lineIndex].slice(0, charIndex - 1);
            return newText;
          });
          setCharIndex((prev) => prev - 1);
        }, typingSpeed);
      } else if (lineIndex > 0) {
        setLineIndex((prev) => prev - 1);
        setCharIndex(phraseLines[lineIndex - 1].length);
      } else {
        setTimeout(() => {
          setDisplayedText(["", "", ""]);
          setLineIndex(0);
          setCharIndex(0);
          setIsTyping(true);
        }, 700);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [isTyping, lineIndex, charIndex]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  const glow =
    "0 0 10px #ffffff, 0 0 30px #88ccff, 0 0 100px rgba(255,255,255,0.5)";
  const cursorStyle = `inline-block w-[3px] h-[1em] bg-[#ccffff] ml-1 align-baseline transition-opacity duration-100 ${
    showCursor ? "opacity-100" : "opacity-0"
  }`;
  const playfairFont = {
    fontFamily: "'Playfair Display', serif",
    textShadow: glow,
  };

  return (
    <div className="relative h-[87vh] flex items-center justify-center text-white text-center px-4 overflow-hidden mb-8">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/images/iso.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-10" />

      {/* Text Content */}
      <div className="relative z-20 max-w-[1000px]">
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-3 tracking-wide uppercase"
          style={playfairFont}
        >
          {displayedText[0]}
          {isTyping && lineIndex === 0 && <span className={cursorStyle} />}
        </h1>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 tracking-wide uppercase"
          style={playfairFont}
        >
          {displayedText[1]}
          {isTyping && lineIndex === 1 && <span className={cursorStyle} />}
        </h2>

        <p
          className="text-base sm:text-lg lg:text-xl xl:text-2xl italic opacity-90 tracking-wide"
          style={playfairFont}
        >
          {displayedText[2]}
          {isTyping && lineIndex === 2 && <span className={cursorStyle} />}
        </p>
      </div>
     
    </div>
  );
}
