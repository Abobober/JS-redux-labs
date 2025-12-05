import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavourite } from "../slices/FavoriteSlice";
import { setMusicFilter } from "../slices/MusicSlice";

function MusicPage() {
  const [albums, setAlbums] = useState([]);
  const dispatch = useDispatch();
  const musicFilter = useSelector((state) => state.music.filter);
  const favList = useSelector((state) => state.favorite?.list || []);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=15")
      .then((res) => res.json())
      .then((data) => setAlbums(data))
      .catch(() => setAlbums([]));
  }, []);

  const isFavorite = (id) => favList.some((it) => it.id === id);

  const toggleFavorite = (album) => {
    if (isFavorite(album.id)) {
      dispatch(removeFavourite(album.id));
    } else {
      dispatch(addFavorite(album));
    }
  };

  const filteredAlbums =
    musicFilter === "all"
      ? albums
      : musicFilter === "favorites"
      ? albums.filter((a) => isFavorite(a.id))
      : albums;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>Album List</h2>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "10px" }}>Filter:</label>
        <select
          value={musicFilter}
          onChange={(e) => dispatch(setMusicFilter(e.target.value))}
          style={{ padding: "6px", borderRadius: "5px" }}
        >
          <option value="all">All</option>
          <option value="favorites">Favorites</option>
        </select>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredAlbums.map((album) => (
          <li
            key={album.id}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px"
            }}
          >
            <div>
              <Link
                to={`/music/${album.id}`}
                style={{
                  color: "#1db954",
                  textDecoration: "none",
                  fontWeight: "500"
                }}
              >
                🎵 {album.title}
              </Link>
            </div>

            <div>
              <button
                onClick={() => toggleFavorite(album)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #ccc",
                  background: isFavorite(album.id) ? "#ffecec" : "#fff",
                  cursor: "pointer"
                }}
              >
                {isFavorite(album.id) ? "Remove from favs" : "Add to favs"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MusicPage;
