import { useState, useEffect } from 'react';

export const useTypewriter = (text, speed = 150, delay = 1000) => {
    const [displayText, setDisplayText] = useState('');
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        let timeout;
        let currentIndex = 0;

        const type = () => {
            if (currentIndex < text.length) {
                setDisplayText((prev) => prev + text.charAt(currentIndex));
                currentIndex++;
                timeout = setTimeout(type, speed);
            } else {
                setIsTyping(false);
            }
        };

        // Initial delay before typing starts
        timeout = setTimeout(type, delay);

        return () => clearTimeout(timeout);
    }, [text, speed, delay]);

    return { displayText, isTyping };
};

// Advanced version that loops through an array of strings
export const useTypewriterLoop = (words, typingSpeed = 100, deletingSpeed = 100, pauseTime = 2000) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Blinking cursor effect
    useEffect(() => {
        const timeout2 = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(timeout2);
    }, []);

    useEffect(() => {
        if (index === words.length) return; // Should not happen with module logic

        if (subIndex === words[index].length + 1 && !reverse) {
            // Finished typing word, wait then delete
            const timeout = setTimeout(() => setReverse(true), pauseTime);
            return () => clearTimeout(timeout);
        }

        if (subIndex === 0 && reverse) {
            // Finished deleting, move to next word
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, words, typingSpeed, deletingSpeed, pauseTime]);

    return `${words[index].substring(0, subIndex)}${blink ? '|' : ' '}`;
};
