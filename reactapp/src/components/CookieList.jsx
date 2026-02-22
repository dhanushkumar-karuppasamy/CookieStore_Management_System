import React from "react";

export default function CookieList({ cookies, onDelete }) {
    if (!cookies.length) {
        return (
            <div style={{
                margin: "36px auto",
                padding: "18px 32px",
                background: "#fff4d6",
                border: "1.5px dashed #c97f41",
                color: "#b97a56",
                borderRadius: "10px",
                textAlign: "center",
                fontSize: "1.15rem",
                width: "fit-content"
            }}>
                No cookies available <span role="img" aria-label="cookie">🍪</span>
            </div>
        );
    }

    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "18px",
            marginTop: "28px"
        }}>
            {cookies.map(cookie => (
                <div key={cookie.id} style={cardStyle}>
                    <h3 style={{ margin: "0 0 8px 0" }}>{cookie.cookieName}</h3>
                    <div><strong>Flavor:</strong> {cookie.flavor}</div>
                    <div><strong>Price:</strong> ₹{cookie.price}</div>
                    <div><strong>Quantity:</strong> {cookie.quantityAvailable}</div>
                    <button
                        onClick={() => onDelete(cookie.id)}
                        style={{
                            background: "#ff5f2e",
                            color: "#fff",
                            border: "none",
                            borderRadius: "5px",
                            padding: "6px 14px",
                            marginTop: "12px",
                            cursor: "pointer"
                        }}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

const cardStyle = {
    background: "#fff8e7",
    border: "1.5px solid #fdb147",
    borderRadius: "10px",
    minWidth: "185px",
    maxWidth: "220px",
    boxShadow: "0 2px 10px #ffefd5",
    padding: "18px 16px",
    fontSize: "1.07rem"
};