import React from "react";
import "./App.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">STEAM</div>
      <ul>
        <li className="active">Store</li>
        <li>Library</li>
        <li>Community</li>
        <li>Profile</li>
      </ul>
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <span className="header-title">Steam Store</span>
      <div className="header-search">
        <input type="text" placeholder="Search games..." />
        <button>Search</button>
      </div>
      <div className="header-user">User123</div>
    </div>
  );
}

function GameCard({ title, img, price }) {
  return (
    <div className="game-card">
      <img src={img} alt={title} />
      <div className="game-info">
        <div className="game-title">{title}</div>
        <div className="game-price">{price}</div>
        <button className="buy-btn">Add to Cart</button>
      </div>
    </div>
  );
}

function Main() {
  // Demo games data
  const games = [
    {
      title: "Half-Life",
      img: "https://cdn.cloudflare.steamstatic.com/steam/apps/70/header.jpg",
      price: "$9.99"
    },
    {
      title: "Portal 2",
      img: "https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg",
      price: "$19.99"
    },
    {
      title: "Counter-Strike",
      img: "https://cdn.cloudflare.steamstatic.com/steam/apps/10/header.jpg",
      price: "$8.49"
    }
  ];
  return (
    <div className="main">
      <h2>Featured & Recommended</h2>
      <div className="game-list">
        {games.map((game) => (
          <GameCard {...game} key={game.title} />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="steam-ui">
      <Sidebar />
      <div className="right">
        <Header />
        <Main />
      </div>
    </div>
  );
}

export default App;