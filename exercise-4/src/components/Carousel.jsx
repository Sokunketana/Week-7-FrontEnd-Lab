import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to manage the current image */
  const [currentIndex, setCurrentIndex] = React.useState(0);

  /* You will need to hanle the click on left and right button */
  function handleLeftClick() {
    setCurrentIndex((currIndex) => (currIndex === 0 ? images.length - 1 : currIndex - 1));
  }

  function handleRightClick() {
    setCurrentIndex((currIndex) => (currIndex === images.length - 1 ? 0 : currIndex + 1));
  }


  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={handleLeftClick} />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currentIndex].src} alt={images[currentIndex].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={handleRightClick} />
    </div>
  );
};
