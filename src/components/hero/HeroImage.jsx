import React from 'react';

export default function Hero(){
  function scrollTo(id){
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({ behavior: 'smooth' });
  }

  const bg = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80";

  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('${bg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '80px 0'
      }}
    >
      <div className="container" style={{textAlign:'center'}}>
        <h1 style={{fontSize:40, margin:0, color:'#07123b'}}>Explore homes that fit your dreams</h1>
        <div style={{marginTop:18}}>
          <button className="btn btn-outline" onClick={()=>scrollTo('houses')}>Houses</button>
          <button className="btn btn-primary" onClick={()=>scrollTo('contact')} style={{marginLeft:10}}>Contact Us</button>
        </div>
      </div>
    </section>
  );
}
