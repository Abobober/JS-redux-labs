import React, { useState } from "react";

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

    const next = () => {
        setStart((prev) => (prev + 1) % albums.length);
    };

    const prev = () => {
        setStart((prev) => (prev - 1 + albums.length) % albums.length);
    };

    const visible = [];
    for (let i = 0; i < visibleCount; i++) {
        visible.push(albums[(start + i) % albums.length]);
    }

    return (
        <div style={{ textAlign: "center", margin: "20px" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
                {visible.map((album, idx) => (
                    <div key={idx}>
                        <img
                            src={album.img}
                            alt={album.title}
                            style={{
                                width: "200px",
                                height: "200px",
                                borderRadius: "10px",
                                objectFit: "cover",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
                            }}
                        />
                        <p style={{ color: "#333", marginTop: "5px" }}>{album.title}</p>
                    </div>
                ))}
            </div>
            <div style={{ marginTop: "15px" }}>
                <button 
                    onClick={prev} 
                    style={{
                        background: "#1db954",
                        color: "#fff",
                        border: "none",
                        padding: "10px 15px",
                        margin: "5px",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Back
                </button>
                <button 
                    onClick={next} 
                    style={{
                        background: "#1db954",
                        color: "#fff",
                        border: "none",
                        padding: "10px 15px",
                        margin: "5px",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

export default Slider;