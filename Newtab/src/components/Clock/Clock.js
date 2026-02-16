import { memo, useEffect, useRef } from 'react';
import './Clock.scss';
import clock from '../../assets/icons/clock-regular.svg';

function Clock() {
    const TimeRef = useRef();
    const DateRef = useRef();

    useEffect(() => {
        function padWithZero(num) {
            return String(num).padStart(2, '0');
        }

        const initTime = () => {
            const current = new Date();
            TimeRef.current.innerHTML =
                padWithZero(current.getHours()) + ':' + padWithZero(current.getMinutes());
            const dayFormat = new Intl.DateTimeFormat('vi-VI', {
                weekday: 'long',
            }).format(current);
            DateRef.current.innerHTML =
                dayFormat +
                ' ' +
                current.getDate() +
                '/' +
                (current.getMonth() + 1) +
                '/' +
                current.getFullYear();
        };
        initTime();

        const intervalId = setInterval(initTime, [1000]);

        return () => {
            clearInterval(intervalId);
        };
    }, []);

    return (
        <div className="clock">
            <img src={clock} className="clockIcon" alt="clockIcon" />
            <div>
                <p ref={TimeRef} className="time">
                    --:--
                </p>
                <p ref={DateRef} className="date">
                    -- --/--/----
                </p>
            </div>
        </div>
    );
}

export default memo(Clock);
