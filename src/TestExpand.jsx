import {AnimatePresence, motion} from "motion/react";
import {useState} from "react";


export default function TestExpand() {

    const [isExpanded, setIsExpanded] = useState(false);
    const [isDiv, setIsDiv] = useState(false);

    const handleExpand = () => {
        setIsExpanded(true);
        // You might use onAnimationComplete for sequential animations,
        // or a setTimeout for simpler cases to trigger the next step.
        setTimeout(() => {
            setIsDiv(true);
        }, 1000); // Adjust timing
    };

    return (
        <AnimatePresence>
            {!isDiv ? (
                <motion.button
                    layout // Enable layout animations
                    layoutId="expandable-element" // Shared layout ID
                    initial={{width: 100, height: 40}}
                    animate={isExpanded ? {width: 200, height: 40} : {}} // Expand width
                    transition={{duration: 0.5}}
                    onClick={handleExpand}
                    style={{background: "blue", color: "white"}}
                >
                    Click Me
                </motion.button>
            ) : (
                <motion.div
                    layout // Enable layout animations
                    layoutId="expandable-element" // Shared layout ID
                    initial={{width: 200, height: 40}} // Start from expanded width
                    animate={{width: 200, height: 100}} // Expand height
                    transition={{duration: 0.5}}
                    style={{
                        background: "green",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}
                >
                    Expanded Div
                </motion.div>
            )}
        </AnimatePresence>
    );

}