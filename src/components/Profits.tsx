import * as React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const settings = {
  infinite: true,
  slidesToScroll: 1,
  variableWidth: true,
  autoplay: 2,
  autoplaySpeed: 3000,
  accessibility: false,
  arrows: false,
  draggable: false,
  pauseOnHover: false,
  speed: 2500,
};

const SLIDER1ITEMS = {
  1: "images/s-1.png",
  2: "images/s-2.png",
  3: "images/s-3.png",
  4: "images/s-4.png",
  5: "images/s-5.png",
}

const SLIDER2ITEMS = {
  1: "images/s-6.png",
  2: "images/s-7.png",
  3: "images/s-8.png",
  4: "images/s-9.png",
}

function Pricing(){
    return(
      <div>
        <div className="text-white text-center text-3xl font-bold mb-6 overflow-hidden py-4">
          14,000+ Member Testimonials
        </div>

        <Slider {...settings}>
          {Object.keys(SLIDER1ITEMS).map((detailKey) => {
            return (
              <div className="px-3">
                <img className="rounded-10 h-[230px]"
                  src={SLIDER1ITEMS[detailKey]}
                />
              </div>
            );
          })}
        </Slider>
      
        <br />

        <Slider {...settings}>
          {Object.keys(SLIDER2ITEMS).map((detailKey) => {
            return (
              <div className="px-3">
                <img className="rounded-10 h-[230px]"
                  src={SLIDER2ITEMS[detailKey]}
                />
              </div>
            );
          })}
        </Slider>
      </div>
    );
}

export default Pricing;