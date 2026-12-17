import { useState, useEffect, useCallback, useRef } from 'react';

import BulletChat from '../bulletChat'
import bulletChatsContainerCss from './index.module.css'

export default function BulletChatsContainer({ bulletChats = [], onRightClick }) {
    const [layoutData, setLayoutData] = useState([]);
    const [playCount, setPlayCount] = useState(0);

    const [isHovered, setIsHovered] = useState(false);

    const timerRef = useRef(null);
    const remainingTimeRef = useRef(0);
    const maxTimeRef = useRef(0);

    const handleContextMenu = (e) => {
        e.preventDefault()
        onRightClick?.(e)
    }

    const generateLayout = useCallback(() => {
        if(!bulletChats || bulletChats.length === 0) {
            return 0
        }

        const lanes = [0, 0, 0, 0, 0];
        let currentDistance = 0;
        let maxTotalTime = 0;

        const newLayout = bulletChats.map((item) => {
            const availableLanes = lanes.map((count, i) => count < 2 ? i : -1).filter(i => i !== -1);
            const laneIndex = availableLanes.length > 0 ? availableLanes[Math.floor(Math.random() * availableLanes.length)] : Math.floor(Math.random() * lanes.length);
            lanes[laneIndex]++;

            const top = (laneIndex * 15) + 5;
            const randomGap = Math.random() * 5;
            const left = currentDistance + randomGap;
            currentDistance += 5 + randomGap;

            const duration = (100 + left) / 10;
            const delay = left * 0.2;

            const totalTime = delay + duration;
            if(totalTime > maxTotalTime) {
                maxTotalTime = totalTime
            }

            return { ...item, top, left, duration };
        });

        maxTimeRef.current = maxTotalTime;

        setLayoutData(newLayout);
        setPlayCount(prev => prev + 1);

        return maxTotalTime;
    }, [bulletChats]);

    const startNextTimer = (time) => {
        maxTimeRef.current = time;
        if(isHovered) {
            return
        }
        
        timerRef.current = setTimeout(() => {
            const maxTime = generateLayout();
            startNextTimer(maxTime);
        }, time * 1000);
    };

    useEffect(() => {
        if(isHovered) {
            if(timerRef.current) {
                clearTimeout(timerRef.current);
                remainingTimeRef.current = maxTimeRef.current * 1000;
            }
        } else {
            if(remainingTimeRef.current > 0) {
                timerRef.current = setTimeout(() => {
                    const maxTime = generateLayout();
                    startNextTimer(maxTime);
                }, remainingTimeRef.current);
                remainingTimeRef.current = 0;
            }
        }
        return () => clearTimeout(timerRef.current);
    }, [isHovered, generateLayout]);

    useEffect(() => {
        const maxTime = generateLayout();
        if(maxTime > 0) {
            startNextTimer(maxTime);
        }
        return () => clearTimeout(timerRef.current);
    }, [generateLayout]);

    return (
        <
            div
            className={ bulletChatsContainerCss['bullet-chats-container'] }
            onMouseEnter={ () => setIsHovered(true) }
            onMouseLeave={ () => setIsHovered(false) }
            onContextMenu={ handleContextMenu }
        >
            {
                layoutData.map((item) => (
                    <div key={`${item.id}-${playCount}`}>
                        <BulletChat { ...item } />
                    </div>
                ))
            }
        </div>
    )
}