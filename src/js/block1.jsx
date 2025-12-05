import React from 'react';
import korzina from '../img/korzina.JPG';
import '../css/block1.css';

const Block1 = () => {
  return (
    <>
      <header className='cart'>
        <h1 className="mirro">Mirro</h1>
        <ul>
          <li>Presets</li>
          <li>Prints</li>
          <li>Store</li>
          <li>About</li>
          <li>Contact</li>
          <img className='korzina' src={korzina} alt="korzina" />
          </ul>
          
      </header>
    </>
  );
};

export default Block1;