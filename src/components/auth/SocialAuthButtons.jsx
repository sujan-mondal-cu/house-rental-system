import React from 'react';
export default function SocialAuthButtons(){ 
  return (
    <div style={{display:'flex',gap:8,marginTop:8}}>
      <button className="btn">Continue with Google</button>
      <button className="btn">Continue with Facebook</button>
    </div>
  );
}

