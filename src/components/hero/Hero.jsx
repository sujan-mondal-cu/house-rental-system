import React from "react";

export default function Hero() {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        textAlign: "center",
        padding: "120px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "44px",
          fontWeight: "800",
          marginBottom: "20px",
          color: "#111827",
        }}
      >
        Explore homes that fit your dreams
      </h1>
      <p style={{ fontSize: "18px", color: "#4b5563", marginBottom: "28px" }}>
        Find your perfect home in just a few clicks.
      </p>
      <div>
        <button className="btn btn-outline" onClick={() => scrollTo("houses")}>
          Houses
        </button>
        <button
          className="btn btn-primary"
          onClick={() => scrollTo("contact")}
          style={{ marginLeft: "10px" }}
        >
          Contact Us
        </button>
      </div>
    </section>
  );
}
