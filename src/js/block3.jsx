import React from "react";
import photo2 from '../img/photo2.JPG';
import '../css/block3.css';

const block3 = () => {
    return (
        <div className="all">
      
       <div className="spisok">
       <img src={photo2} alt="2" className="zik"/>
        <ul>
        
        <li className="s2"><h4>Services</h4></li>
        </ul>
       <ul className="s1">
            <li className="s3"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.</p></li>
        </ul>
       </div>
       <div className="blocks">
        <div className="form1">
            <div className="f1">
            <h2>Wedding Photography</h2>
            <p>Wedding photography is often called the bread and butter of photographers — but that doesn't mean it has to be boring. Quite the opposite!</p>
            <p>Read more &rarr;</p>
            </div>

            <div className="f1">
            <h2>Sports Photography</h2>
            <p>Sports photography is awesome. Sitting on the sidelines with a massive telephoto allows me to get right into the action — I love shooting sports where there's a lot of explosive movement.</p>
            <p>Read more &rarr;</p>
            </div>

            <div className="f1">
            <h2>Portrait Photography</h2>
            <p>Who doesn't love portrait photography? I love being able to capture that expression, quirk, smile or whatever, that sort of defines a person.</p>
            <p>Read more &rarr;</p>
            </div>
        </div>
        <div className="form2">
            <div className="f1">
            <h2>Architecture Photography</h2>
            <p>The nice thing about shooting architecture is that it's so easy to do. Seriously, just pick up your camera and get out there.The nice thing about shooting architecture (in my opinion) is that it's so easy to do. Seriously, just pick up your camera and get out there.</p>
            <p>Read more &rarr;</p>
            </div>

            <div className="f1">
            <h2>Animal Photography</h2>
            <p>Whenever I'm travelling I always make sure to pack gear that allows me to capture the local wildlife. The eagle that takes flight in this picture is probably my most prized image.</p>
            <p>Read more &rarr;</p>
            </div>
            
            <div className="f1">
            <h2>Food Photography</h2>
            <p>I do food photography for blogs, restaurants, influencers, YouTube channels — but most importantly (if I manage to cook something that looks good) — I do food photography for myself.</p>
            <p>Read more &rarr;</p>
            </div>
        </div>

        <div className="form3">
            <div className="f1">
            <h2>Nature Photography</h2>
            <p>Landscape photography just never gets old. Someone told me that those are the kinds of pictures you never look. Well, I don't agree.</p>
            <p>Read more &rarr;</p>
            </div>
        </div>
       </div>
       </div>
    );
};

export default block3;