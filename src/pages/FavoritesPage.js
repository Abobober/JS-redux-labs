import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite } from "../slices/FavoriteSlice";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const favList = useSelector((state) => state.favorite?.list || []);
  const dispatch = useDispatch();

  if (favList.length === 0) {
    return (
      <div className="page-padding">
        <h1>Favorites</h1>
        <p>No favs yet.</p>
      </div>
    );
  }

  return (
    <div className="page-padding">
      <h1>Favorites</h1>
      <ul className="fav-list">
        {favList.map((item) => (
          <li key={item.id} className="fav-item">
            <div>
              <Link to={`/music/${item.id}`} className="fav-link">
                🎵 {item.title}
              </Link>
            </div>
            <div>
              <button
                onClick={() => dispatch(removeFavourite(item.id))}
                className="btn-small"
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
