import React, { useState } from "react";

const flavorOptions = [
    "Chocolate", "Vanilla", "Strawberry", "Butter"
];

export default function CookieForm({ onAdd }) {
    const [cookieName, setCookieName] = useState("");
    const [flavor, setFlavor] = useState("");
    const [price, setPrice] = useState("");
    const [quantityAvailable, setQuantityAvailable] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!cookieName || !flavor || !price || !quantityAvailable) return;
        onAdd({
            cookieName,
            flavor,
            price: Number(price),
            quantityAvailable: Number(quantityAvailable),
        });
        setCookieName("");
        setFlavor("");
        setPrice("");
        setQuantityAvailable("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "14px", alignItems: "center", margin: "18px 0" }}>
            <input
                type="text"
                placeholder="Cookie Name"
                value={cookieName}
                onChange={e => setCookieName(e.target.value)}
                style={inputStyle}
                required
            />
            <input
                type="text"
                placeholder="Flavor"
                value={flavor}
                onChange={e => setFlavor(e.target.value)}
                style={inputStyle}
                required
                list="flavor-list"
            />
            <datalist id="flavor-list">
                {flavorOptions.map(opt => <option key={opt} value={opt} />)}
            </datalist>
            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={e => setPrice(e.target.value)}
                style={inputStyle}
                min="1"
                required
            />
            <input
                type="number"
                placeholder="Quantity"
                value={quantityAvailable}
                onChange={e => setQuantityAvailable(e.target.value)}
                style={inputStyle}
                min="1"
                required
            />
            <button
                type="submit"
                style={{
                    background: "#ffa500",
                    color: "#fff",
                    border: "none",
                    padding: "10px 24px",
                    borderRadius: "7px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    fontSize: "1.1rem"
                }}>
                Add Cookie
            </button>
        </form>
    );
}

const inputStyle = {
    padding: "8px",
    border: "1.5px solid #8d5524",
    borderRadius: "6px",
    fontSize: "1rem",
    minWidth: "140px"
};