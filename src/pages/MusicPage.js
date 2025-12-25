import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavourite } from "../slices/FavoriteSlice";
import { setMusicFilter } from "../slices/MusicSlice";
import "../styles/layout.css";
import "../styles/music.css";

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
    <div className="page-container">
      <h2 className="album-title">Album List</h2>

      <div className="filter-row">
        <label>Filter:</label>
        <select
          value={musicFilter}
          onChange={(e) => dispatch(setMusicFilter(e.target.value))}
        >
          <option value="all">All</option>
          <option value="favorites">Favorites</option>
        </select>
      </div>

      <ul className="album-list">
        {filteredAlbums.map((album) => (
          <li key={album.id} className="album-item">
            <div>
              <Link to={`/music/${album.id}`} className="album-link">
                🎵 {album.title}
              </Link>
            </div>

            <div>
              <button
                onClick={() => toggleFavorite(album)}
                className={`fav-btn ${isFavorite(album.id) ? "active" : ""}`}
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
