import { useEffect, useEffectEvent, useState } from 'react';
import { playSound } from '../utils/audio.js';

export function usePlayer({ rows, activeCells, columns, speed, volume, isLooping }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentColumn, setCurrentColumn] = useState(-1);

    function playColumn(column) {
        for (const row of rows) {
            const cellId = `${row.instrumentId}-${row.noteName}-${column}`;
            if (activeCells.includes(cellId)) {
                playSound(row.url, volume);
            }
        }
    }
    const playNextColumn = useEffectEvent(() => {
        let next = currentColumn + 1;
        if (next >= columns) {
            if (!isLooping) {
                stop();
                return;
            }
            next = 0;
        }
        playColumn(next);
        setCurrentColumn(next);
    });
    useEffect(() => {
        if (!isPlaying) return;
        const millisecondsPerColumn = 60000 / speed;
        const timer = setInterval(() => playNextColumn(), millisecondsPerColumn);
        return () => clearInterval(timer);
    }, [isPlaying, speed]);

    function stop() {
        setIsPlaying(false);
        setCurrentColumn(-1);
    }
    return {
        isPlaying,
        currentColumn,
        play: () => setIsPlaying(true),
        pause: () => setIsPlaying(false),
        stop,
    };
}
