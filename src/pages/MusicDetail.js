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

  if (!album) return <p style={{ padding: "20px" }}>Loading</p>;

  const isFav = favList.some((it) => it.id === album.id);

  const toggle = () => {
    if (isFav) {
      dispatch(removeFavourite(album.id));
    } else {
      dispatch(addFavorite(album));
    }
  };

return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "10px" }}>{album.title}</h2>
      <p style={{ lineHeight: "1.6", color: "#333" }}>{album.body}</p>
      <p style={{ marginTop: "20px", color: "#666" }}>
        <b>Albom ID:</b> {album.id}
      </p>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={toggle}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            cursor: "pointer",
            background: isFav ? "#ffecec" : "#fff"
          }}
        >
          {isFav ? "Remove from favs" : "Add to favs"}
        </button>
      </div>
    </div>
  );
}

export default MusicDetail;
