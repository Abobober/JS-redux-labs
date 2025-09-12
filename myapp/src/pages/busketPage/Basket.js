import React, { useState } from "react";

function Basket() {
  const [products, setProducts] = useState([]); // список товаров
  const [orders, setOrders] = useState([]); // список заказов

  const [productName, setProductName] = useState(""); // добавление товара

  const [orderName, setOrderName] = useState("");
  const [orderAge, setOrderAge] = useState("");
  const [orderProduct, setOrderProduct] = useState("");
  const [orderStatus, setOrderStatus] = useState("Не доставлен");

  // добавить товар
  const addProduct = () => {
    if (productName.trim() === "") return;
    setProducts([...products, productName]);
    setProductName("");
  };

  // добавить заказ
  const addOrder = () => {
    if (!orderName || !orderAge || !orderProduct) return;
    const newOrder = {
      name: orderName,
      age: orderAge,
      product: orderProduct,
      status: orderStatus,
    };
    setOrders([...orders, newOrder]);
    setOrderName("");
    setOrderAge("");
    setOrderProduct("");
    setOrderStatus("Не доставлен");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Корзина заказов</h2>

      {/* Добавление товара */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Добавить товар</h3>
        <input
          type="text"
          placeholder="Название товара"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <button onClick={addProduct}>Добавить</button>

        <div>
          <strong>Список товаров:</strong>
          <ul>
            {products.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Добавление заказа */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Добавить заказ</h3>
        <input
          type="text"
          placeholder="Имя"
          value={orderName}
          onChange={(e) => setOrderName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Возраст"
          value={orderAge}
          onChange={(e) => setOrderAge(e.target.value)}
        />

        {/* выпадающий список товаров */}
        <select
          value={orderProduct}
          onChange={(e) => setOrderProduct(e.target.value)}
        >
          <option value="">Выберите товар</option>
          {products.map((p, i) => (
            <option key={i} value={p}>
              {p}
            </option>
          ))}
        </select>

        {/* статус */}
        <select
          value={orderStatus}
          onChange={(e) => setOrderStatus(e.target.value)}
        >
          <option value="Не доставлен">Не доставлен</option>
          <option value="Доставлен">Доставлен</option>
        </select>

        <button onClick={addOrder}>Добавить заказ</button>
      </div>

      {/* Список заказов */}
      <div>
        <h3>Список заказов</h3>
        <ul>
          {orders.map((o, i) => (
            <li key={i}>
              {o.name} ({o.age} лет) заказал {o.product} — {o.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Basket;
