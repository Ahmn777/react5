import React from 'react';
import ReactDOM from 'react-dom/client';

// Импортируйте ваши компоненты
import Block1 from './js/block1';
import Block2 from './js/block2';
import Block3 from './js/block3';
import Block4 from './js/block4';
import Block5 from './js/block5';
import Block6 from './js/block6';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Block1 />
    <Block2 />
    <Block3 />
    <Block4 />
    <Block5 />
    <Block6 />



  </React.StrictMode>
);