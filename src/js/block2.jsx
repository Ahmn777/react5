import React from 'react';
import '../css/block2.css';
import ami from '../img/ami.JPG';

const block2 = () => {
    return(
        <>
        <img className='ami' src={ami} alt="Ami" />
      <div className='lala'>
      <h2 className='James'>Hi, I'm James Mirro & I'm a photographer.</h2>
        <p className="lorem">
          Lorem ipsum dolor sit amet, 
          consectetur adipiscing elit. 
          Suspendisse varius enim in eros elementum tristique. Duis cursus, 
          mi quis viverra ornare, eros dolor interdum nulla, ut 
          commodo diam libero vitae erat. Aenean faucibus
           nibh et justo cursus id rutrum lorem imperdiet. 
           Nunc ut sem vitae risus tristique posuere.
        </p>
        <button className='read'>Read more</button>
      </div>
        </>
    );
};
export default block2;
   