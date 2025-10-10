import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MusicDetail() {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setAlbum(data));
  }, [id]);

  if (!album) return <p style={{ padding: "20px" }}>Loading</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "10px" }}>{album.title}</h2>
      <p style={{ lineHeight: "1.6", color: "#333" }}>{album.body}</p>
      <p style={{ marginTop: "20px", color: "#666" }}>
        <b>Albom ID:</b> {album.id}
      </p>
    </div>
  );
}

export default MusicDetail;
