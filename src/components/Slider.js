import React, { useState, useEffect } from "react";

const albums = [
    { title: "Rock Vibes", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4" },
    { title: "Jazz Evening", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d" },
    { title: "Pop Hits", img: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a" },
    { title: "Electronic Mix", img: "https://images.unsplash.com/photo-1616709676522-9861033271a2?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { title: "Chillout", img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2" }
];

function Slider() {
    const [start, setStart] = useState(0);
    const visibleCount = 3;
    const [fade, setFade] = useState(true);

    const next = () => {
        setFade(false);
        setTimeout(() => {
            setStart((prev) => (prev + 1) % albums.length);
            setFade(true);
        }, 300);
    };

    const prev = () => {
        setFade(false);
        setTimeout(() => {
            setStart((prev) => (prev - 1 + albums.length) % albums.length);
            setFade(true);
        }, 300);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            next();
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const visible = [];
    for (let i = 0; i < visibleCount; i++) {
        visible.push(albums[(start + i) % albums.length]);
    }

    return (
        <div className="slider-root">
            <div
                className="slider-row"
                style={{ opacity: fade ? 1 : 0 }}
            >
                {visible.map((album, idx) => (
                    <div key={idx} className="slider-item">
                        <img src={album.img} alt={album.title} />
                        <p className="slider-title">{album.title}</p>
                    </div>
                ))}
            </div>
            <div style={{ marginTop: "15px" }}>
                <button onClick={prev} className="primary-button">Back</button>
                <button onClick={next} className="primary-button">Next</button>
            </div>
        </div>
    );
}

export default Slider;