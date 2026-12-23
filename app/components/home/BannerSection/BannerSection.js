"use client";

import Link from "next/link";
import "./custom.css";
import { FaArrowRight } from "react-icons/fa";

export default function BannerSection() {
  return (
    <div
      id="homepageHeroCarousel"
      className="carousel slide homepage-hero-carousel"
      data-bs-ride="carousel"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#homepageHeroCarousel"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        />
        <button
          type="button"
          data-bs-target="#homepageHeroCarousel"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        />
        <button
          type="button"
          data-bs-target="#homepageHeroCarousel"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        />
      </div>
      <div className="carousel-inner carouselFixed">
        <div className="carousel-item active h-100">
          <img
            src="/images/homepage/banner/test-banner-001.webp"
            className="d-block w-100 bannerImg"
            alt="..."
          />
          <div className="carouselOverlay" />
          <div className="carouselCaptionCustom">
            <div className="container h-100 d-flex align-items-center">
              <div className="carouselContent">
                <h1 className="carouselHeading">Transform Ideas Into AI Solutions</h1>
                <p className="carouselDesc">Hire AI Experts for Agents AI & Intelligent Agent Development</p>
                <div className="btnblock">
                  <Link href="https://www.tech2globe.ai" className="button-red mt-2 mx-0" target="_blank">Talk to an AI Expert <FaArrowRight /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item h-100 ecomm">
          <img
            src="/images/homepage/banner/test-banner-002.webp"
            className="d-block w-100 bannerImg"
            alt="..."
          />
          <div className="carouselOverlay" />
          <div className="carouselCaptionCustom">
            <div className="container h-100 d-flex align-items-center">
              <div className="carouselContent">
                <h1 className="carouselHeading">Smart eCommerce & Digital Growth Solutions</h1>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/homepage/banner/test-banner-003.webp"
            className="d-block w-100 bannerImg"
            alt="..."
          />
          <div className="carouselOverlay" />
          <div className="carouselCaptionCustom">
            <div className="container h-100 d-flex align-items-center">
              <div className="carouselContent">
                <h1 className="carouselHeading">Data Management Solution</h1>
                <p className="carouselDesc">transforming data into organized, secure and actionable insights to drive better business decisions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#homepageHeroCarousel"
        data-bs-slide="prev"
      >
        <div className="carouselArrowCircle">
          <span className="carousel-control-prev-icon carouselArrowIcon" aria-hidden="true" />
        </div>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#homepageHeroCarousel"
        data-bs-slide="next"
      >
        <div className="carouselArrowCircle">
          <span className="carousel-control-next-icon carouselArrowIcon" aria-hidden="true" />
        </div>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}