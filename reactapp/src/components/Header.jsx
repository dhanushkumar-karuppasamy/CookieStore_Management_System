import React from "react";

export default function Header() {
    return (
        <header style={{
            background: "linear-gradient(90deg, #ffc857 0%, #fdb147 100%)",
            padding: "32px 0 24px 0",
            boxShadow: "0 2px 5px #bf9000",
            marginBottom: "30px"
        }}>
            <h1 style={{
                fontSize: "2.8rem",
                fontWeight: "bold",
                textAlign: "center",
                color: "#432818",
                marginBottom: "8px"
            }}>
                <span role="img" aria-label="cookie">🍪</span> Cookie Store Management
            </h1>
            <p style={{
                textAlign: "center",
                fontSize: "1.15rem",
                color: "#8d5524",
                fontStyle: "italic"
            }}>
                Manage cookies with ease!
            </p>
        </header>
    );
}