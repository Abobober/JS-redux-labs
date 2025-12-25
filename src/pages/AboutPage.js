import React from "react";
import "../styles/layout.css";

export default function AboutPage() {
  return (
    <div className="page-container">
      <div className="about-card">
        <h1>About Us</h1>
        <p>
          Spofity — учебный проект, вдохновлённый идеей музыкального стриминга ага.
          Здесь можно искать музыку, сохранять избранное и создавать заказы
          на покупку винила и редких коллекционных изданий.
        </p>
        <p>
          Проект создан для практики: React, Redux, маршрутизация, формы, работа
          с состоянием. В будущем можно расширить функционал.
        </p>
      </div>
    </div>
  );
}
