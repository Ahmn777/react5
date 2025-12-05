import React from 'react';
import photo2 from '../img/photo2.JPG';
import photo4 from '../img/photo4.JPG';
import photo5 from '../img/photo5.JPG';
import photo6 from '../img/photo6.JPG';
import '../css/block4.css';

const block4 = () => {
    return(
        <div className='all_4'>
            <div className='spiski'>
            <span className='zik'><img src={photo2} alt="2" /></span>
            <ul>
               
                <li><h4 className='preset'>Preset Store</h4></li>
                
            </ul>
            <ul>
            <li><p className='lorem'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.</p></li>

            </ul>
            
               
            
                <div className='form1'>
                    <div className='f1'>
                        <ul>
                            <li><img src={photo5} alt="2" className="photo5"/></li>
                            <li><h5 className='mirror'>Mirro Preset Pack Vol. 01</h5></li>
                            <li><p className='volum'>The first volume is my go-to presets when shooting action sports. Just the right amount of contrast and highlights to make your photo (literally) pop!</p></li>
                           
                        </ul>
                    </div>

                </div>
                <div className='form2'>
                    <div className='f1'>
                    <li><img src={photo4} alt="2" className="photo4"/></li>
                    <li><h5>Mirro Preset Pack Vol. 02</h5></li>
                    <li><p>Vol. 02 is dedicated solely to landscape photography. Pay attention to your exposure while out there and these presets will make your photos look great.</p></li>
                    </div>
                </div>
                <div className='form3'>
                    <div className='f1'>
                    <li><img src={photo6} alt="2" className="photo6"/></li>
                    <li><h5>Mirro Preset Pack Vol. 03</h5></li>
                    <li><p>These are a collection of my most used wedding presets — use with caution as you'll end up loving wedding photography.</p></li>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default block4;