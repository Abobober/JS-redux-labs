import React, { useEffect, useState } from "react";

function UserList() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((json) => {
                setData(json);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p style={{ textAlign: "center" }}>Loading...</p>;
    }

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h2>Our Top Sponsors</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {data.slice(0, 5).map((user) => (
                    <li 
                        key={user.id}
                        style={{
                            margin: "10px 0",
                            padding: "10px",
                            border: "1px solid #ddd",
                            borderRadius: "5px"
                        }}
                    >
                        {user.name} — {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;
