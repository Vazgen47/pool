'use client';
import { useState, useRef } from 'react';
import { Buttons } from './components/Buttons';
import { Pool } from './components/Pool';

export default function App() {
    const [count, setCount] = useState(0);
    const isRunning = useRef(false);
    const MAX_LEVEL = 10; // max water level
    const MIN_LEVEL = 0;  // min water level

    const controlPool = (direction) => {
        if (isRunning.current) return;
        isRunning.current = true;

        const startTime = Date.now();
        const interval = setInterval(() => {
            setCount(prev => {
                const newCount = prev + direction;

                // սահմանների ստուգում՝ ջուրը չանցնի 0–10 սահմանը
                if (newCount < MIN_LEVEL || newCount > MAX_LEVEL) return prev;
                return newCount;
            });

            if (Date.now() - startTime > 5000) {
                clearInterval(interval);
                isRunning.current = false;
            }
        }, 500);
    };

    return (
        <div className="App">
            <h1>POOL – {count}</h1>
            <Buttons 
                fillPool={() => controlPool(1)} 
                emptyPool={() => controlPool(-1)} 
            />
            <Pool count={count} />
        </div>
    );
}
