import React, { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";

// 数値をカウントアップ表示するコンポーネント
const AnimatedNumber = ({ value, format = (v) => v }) => {
    const target = Number(value) || 0;
    const [display, setDisplay] = useState(target);
    const fromRef = useRef(0);

    useEffect(() => {
        const controls = animate(fromRef.current, target, {
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => setDisplay(Math.round(v)),
        });
        fromRef.current = target;
        return () => controls.stop();
    }, [target]);

    return <>{format(display)}</>;
};

export default AnimatedNumber;
