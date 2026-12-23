"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Style from "./BrandSection.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar as faSolidStar,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as faRegularStar } from "@fortawesome/free-regular-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const brandData = [
  {
    img: "/images/homepage/stats-clutch.png",
    alt: "Tech2Globe Clutch Reviews",
    rating: 5.0,
    reviews: "45+ Reviews",
    full: 5,
    empty: 0,
    style: Style.subStarContainer1,
  },
  {
    img: "/images/homepage/stats-google.png",
    alt: "Tech2Globe Google Reviews",
    rating: 4.0,
    reviews: "395+ Reviews",
    full: 4,
    empty: 1,
    style: Style.subStarContainer2,
  },
  {
    img: "/images/homepage/stats-trustpilot.png",
    alt: "Tech2Globe Trustpilot Reviews",
    rating: 4.2,
    reviews: "5+ Reviews",
    full: 4,
    empty: 1,
    style: Style.subStarContainer3,
  },
  {
    img: "/images/homepage/stats-designrush.png",
    alt: "Tech2Globe DesignRush Reviews",
    rating: 4.9,
    reviews: "20+ Reviews",
    full: 5,
    empty: 0,
    style: Style.subStarContainer4,
  },
  {
    img: "/images/homepage/stats-goodfirm.png",
    alt: "Tech2Globe GoodFirms Reviews",
    rating: 5.0,
    reviews: "30+ Reviews",
    full: 5,
    empty: 0,
    style: Style.subStarContainer5,
  },
];

function formatRating(rating) {
  return rating % 1 === 0 ? Math.trunc(rating) : rating;
}

function BrandCard({ item }) {
  return (
    <div className={Style.brandItem}>
      <div className={Style.ratingContent}>
        <div className={Style.imgContainer}>
          <Image
            src={item.img}
            alt={item.alt}
            width={130}
            height={42}
            className="img-fluid"
          />
        </div>
        <div className={Style.starContainer}>
          <div className={`${Style.subStarContainer} ${item.style}`}>
            <span className={Style.reviewNum}>{formatRating(item.rating)}</span>
            <span className={Style.starRow}>
              {[...Array(item.full)].map((_, i) => (
                <FontAwesomeIcon key={`f-${i}`} icon={faSolidStar} />
              ))}
              {[...Array(item.empty)].map((_, i) => (
                <FontAwesomeIcon key={`e-${i}`} icon={faRegularStar} />
              ))}
            </span>
          </div>
          <div className={Style.reviewCounter}>
            <p>{item.reviews}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrandSlider() {
  const [swiper, setSwiper] = useState(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncNavState = useCallback((instance) => {
    if (!instance) return;
    setAtStart(instance.isBeginning);
    setAtEnd(instance.isEnd);
  }, []);

  return (
    <div className={Style.mobileBrandSlider}>
      <button
        type="button"
        className={`${Style.sliderArrow} ${Style.sliderArrowPrev} ${
          atStart ? Style.sliderArrowDisabled : ""
        }`}
        aria-label="Previous reviews"
        onClick={() => swiper?.slidePrev()}
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <Swiper
        slidesPerView={2}
        slidesPerGroup={1}
        spaceBetween={10}
        className={Style.brandSwiper}
        onSwiper={(instance) => {
          setSwiper(instance);
          syncNavState(instance);
        }}
        onSlideChange={syncNavState}
        onResize={syncNavState}
      >
        {brandData.map((item, index) => (
          <SwiperSlide key={index} className={Style.brandSlide}>
            <BrandCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        type="button"
        className={`${Style.sliderArrow} ${Style.sliderArrowNext} ${
          atEnd ? Style.sliderArrowDisabled : ""
        }`}
        aria-label="Next reviews"
        onClick={() => swiper?.slideNext()}
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}

export default function BrandSection({ variant = "default" }) {
  const isMenu = variant === "menu";
  const isHomepage = variant === "homepage";

  let sectionClass = "container pb-0";
  if (isMenu) sectionClass = Style.menuBrandSection;
  else if (isHomepage) sectionClass = `${Style.homepageBrandSection} container pb-0`;

  return (
    <section className={sectionClass} aria-label="Review ratings">
      <div
        className={`${Style.BrandBox} ${isMenu ? Style.BrandBoxMenu : ""} ${
          isHomepage ? Style.BrandBoxHomepage : ""
        }`}
      >
        {!isMenu && (
          <div
            className={`row d-flex justify-content-center mb-0 ${Style.desktopBrandRow}`}
          >
            {brandData.map((item, index) => (
              <BrandCard key={index} item={item} />
            ))}
          </div>
        )}

        <BrandSlider />
      </div>
    </section>
  );
}