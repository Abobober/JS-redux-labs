import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MusicPage() {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=15")
      .then((res) => res.json())
      .then((data) => setAlbums(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>Album List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {albums.map((album) => (
          <li key={album.id} style={{ marginBottom: "10px" }}>
            <Link
              to={`/music/${album.id}`}
              style={{
                color: "#1db954",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              🎵 {album.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MusicPage;
