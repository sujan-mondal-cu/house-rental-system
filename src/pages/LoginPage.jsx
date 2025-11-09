import React from "react";
import AuthModal from "../components/auth/AuthModal";


export default function LoginPage() {
  return (
    <div style={{ padding: "80px 0", textAlign: "center" }}>
      <h2>Login / Sign Up</h2>
      <AuthModal isOpen={true} mode="login" onClose={() => {}} />
    </div>
  );
}
