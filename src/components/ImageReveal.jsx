// components/ImageReveal.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./ImageReveal.css";
import useScrollAnimation from "../utils/UseScrollAnimation";

gsap.registerPlugin(ScrollTrigger);

const ImageReveal = () => {


 useScrollAnimation()
   useEffect(() => {
    console.log("ImageReveal mounted");
    return () => {
      console.log("ImageReveal unmounted");
    };
  }, []);

  return (
   <section className="imagereveal_spotlight ">
      <div className="textreveal_header textreveal_headline-sequence">
        <h1 className="imagereveal_text">Where Frames Fade into Fates</h1>
        <h1 className="imagereveal_text">Second Message</h1>
        <h1 className="imagereveal_text">Third Message</h1>
      </div>
      <div className="imagereveal_spotlight-images">
        <div className="imagereveal_row">
          <div className="imagereveal_img">
            <img className="imagereveal_displayimage" src="/imageone.jpg" alt="dr" />
          </div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage" src="/imagetwo.jpg" alt="dr" /></div>
        </div>
        <div className="imagereveal_row">
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imagethree.jpg" alt="dr" /></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imagefour.jpg" alt="dr" /></div>
        </div>
        <div className="imagereveal_row">
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imagefive.jpg" alt="dr" /></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"></div>
        </div>
        <div className="imagereveal_row">
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imagesix.jpg" alt="dr" /></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imageseven.jpg" alt="dr" /></div>
          <div className="imagereveal_img"></div>
        </div>
        <div className="imagereveal_row">
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imageeight.jpg" alt="dr" /></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"></div>
        </div>
        <div className="imagereveal_row">
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"><img className="imagereveal_displayimage"  src="/imagenine.jpeg" alt="dr" /></div>
          <div className="imagereveal_img"></div>
          <div className="imagereveal_img"></div>
        </div>
      
       
      </div>
      <div className="imagereveal_mask-container">
        <div className="imagereveal_mask-img">
          <img className="imagereveal_banner" src="/spotlightbanner.jpg" alt="dr" />
        </div>
       <div className="finaltext_header">
          <h1 className="final_text">the last Frame hits hard</h1>
        </div>
      </div> 
    </section>
          
  );
};

export default ImageReveal;