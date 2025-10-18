import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite } from "../slices/FavoriteSlice";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const favList = useSelector((state) => state.favorite?.list || []);
  const dispatch = useDispatch();

  if (favList.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Favorites</h1>
        <p>No favs yet.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Favorites</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {favList.map((item) => (
          <li
            key={item.id}
            style={{
              marginBottom: 12,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div>
              <Link to={`/music/${item.id}`} style={{ textDecoration: "none", color: "#1db954" }}>
                🎵 {item.title}
              </Link>
            </div>
            <div>
              <button
                onClick={() => dispatch(removeFavourite(item.id))}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #ccc",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
