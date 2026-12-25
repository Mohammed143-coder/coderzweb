"use client";
import React, { useState, useCallback, useEffect } from "react";

const TypeWriter = ({
  sentences,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}) => {
  const initialSentence = sentences[0] || "";
  const [text, setText] = useState(initialSentence);
  const [isDeleting, setIsDeleting] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(initialSentence.length);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
      setIsDeleting(true);
    }, pauseDuration);
    return () => clearTimeout(startTimer);
  }, [pauseDuration]);

  const typeEffect = useCallback(() => {
    if (!started) return;
    const currentSentence = sentences[sentenceIndex];

    if (isDeleting) {
      setText(currentSentence.substring(0, charIndex - 1));
      setCharIndex(charIndex - 1);

      if (charIndex === 0) {
        setIsDeleting(false);
        setSentenceIndex((sentenceIndex + 1) % sentences.length);
      }
    } else {
      setText(currentSentence.substring(0, charIndex + 1));
      setCharIndex(charIndex + 1);

      if (charIndex === currentSentence.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    }
  }, [charIndex, isDeleting, sentenceIndex, sentences, pauseDuration, started]);

  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(
      typeEffect,
      isDeleting ? deletingSpeed : typingSpeed,
    );
    return () => clearTimeout(timer);
  }, [typeEffect, isDeleting, deletingSpeed, typingSpeed, started]);

  return (
    <span className="inline-block min-h-[1.5em]">
      <span className="text-xl md:text-3xl text-[#A2B2FB]">{text || "\u00A0"}</span>
    </span>
  );
};

export default TypeWriter;
