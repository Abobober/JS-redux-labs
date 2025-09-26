import React from "react";
import Ticker from "../components/Ticker";
import Slider from "../components/Slider";
import PostsList from "../components/PostsList";
import UserList from "../components/UserList";

function HomePage() {
    return (
        <div>
            <Ticker />
            <h1 style={{ textAlign: "center" }}>Trending Genres</h1>
            <Slider />
            <PostsList />
            <UserList />
        </div>
    );
}

export default HomePage;
