import Ticker from "../components/Ticker";
import Slider from "../components/Slider";

function HomePage() {
    return (
        <div>
            <Ticker />
            <h1 className="centered-top" style={{ marginTop: 0 }}>Trending Genres</h1>
            <Slider />
        </div>
    );
}

export default HomePage;
