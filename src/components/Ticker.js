import React from "react";

function Ticker() {
    return (
        <div style={{
            overflow: "hidden",
            background: "#000",
            color: "#5eeb8fff",
            padding: "10px",
            whiteSpace: "nowrap",
            position: "relative"
        }}>
            <div style={{
                display: "inline-block",
                paddingLeft: "100%",
                animation: "scroll 15s linear infinite"
            }}>
                New huge update! Now you can listen to 5 more ads per track!
            </div>

            <style>
                {`
                    @keyframes scroll {
                        0% { transform: translateX(0%); }
                        100% { transform: translateX(-100%); }
                    }
                `}
            </style>
        </div>
    );
}

export default Ticker;
