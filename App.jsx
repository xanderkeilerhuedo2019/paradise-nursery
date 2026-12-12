import React from 'react';
import { Link } from 'react-router-dom';

const App = () => {
  return (
    <div className="home-container">
      <h1>🌿 Paradise Nursery</h1>
      <p>Descubre la belleza de las mejores plantas de interior. Transforma tu hogar en un oasis de naturaleza.</p>
      <Link to="/productos">
        <button className="start-btn">Comenzar</button>
      </Link>
    </div>
  );
};

export default App;