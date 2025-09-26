import React from "react";

function PostsList() {
    const artists = ["A Weekend", "Imagined Dragon", "Bill Eyelash", "Arctic Monk", "Emimem"];

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>Popular Now</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {artists.map((artist, index) => (
                    <li key={index} style={{ margin: "5px 0" }}>
                        {artist}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PostsList;

