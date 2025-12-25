import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavourite } from "../slices/FavoriteSlice";

function MusicDetail() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const dispatch = useDispatch();
  const favList = useSelector((state) => state.favorite?.list || []);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setAlbum(data))
      .catch(() => setAlbum(null));
  }, [id]);

  if (!album) return <p className="page-padding">Loading</p>;

  const isFav = favList.some((it) => it.id === album.id);

  const toggle = () => {
    if (isFav) {
      dispatch(removeFavourite(album.id));
    } else {
      dispatch(addFavorite(album));
    }
  };

  return (
    <div className="detail-container">
      <h2 className="detail-title">{album.title}</h2>
      <p className="detail-body">{album.body}</p>
      <p className="muted">
        <b>Albom ID:</b> {album.id}
      </p>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={toggle}
          className={`fav-btn-detail ${isFav ? "active" : ""}`}
        >
          {isFav ? "Remove from favs" : "Add to favs"}
        </button>
      </div>
    </div>
  );
}

export default MusicDetail;
