import React from 'react';
import '../css/block6.css';
import inst from '../img/inst.JPG';

const block6 = () => {
    return(
     <div className='glav'>
        <div className='sp1'>
            <ul className='pag'>
                <li><h4>PAGES</h4></li>
                <li>Home</li>
                <li>Store</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
        <div className='sp1'>
            <ul className='store'>
                <li><h4>STORE CATEGORIES</h4></li>
                <li>Presets</li>
                <li>Prints</li>
            </ul>
        </div>
        <div className='sp2'>
            <ul className='preset'>
                <li><h4>PRESET PACKS</h4></li>
                <li>Mirro Preset Pack Vol. 01</li>
                <li>Mirro Preset Pack Vol. 02</li>
                <li>Mirro Preset Pack Vol. 03</li>
                <li>Mirro Preset Pack Vol. 04</li>
            </ul>
        </div>
        <div className='sp2'>
            <ul className='bus'>
                <li><h4>BUSINESS AREAS</h4></li>
                <li>Wedding Photography</li>
                <li>Sports Photography</li>
                <li>Portrait Photography</li>
                <li>Architecture Photography</li>
                <li>Animal Photography</li>
                <li>Food Photography</li>
                <li>Nature Photography</li>
            </ul>
        </div>
        <div className='sp3'>
            <ul className='uti'>
                <li><h4>UTILITY PAGES</h4></li>
                <li>Instructions</li>
                <li>Style guide</li>
                <li>Licenses</li>
                <li>Changelog</li>
                <li>404</li>
            </ul>
        </div>
        <div className='sp4'>
            <ul className='news'>
                <li><h4>NEWSLETTER</h4></li>
                <li>Subscribe to my newsletter where I share news about upcoming printings and preset sales.</li>
            </ul>
        </div>
        <div><input type="Email address" /></div>
        <img src={inst} alt="2" className="inst"/>
     </div>
    );
};




export default block6;