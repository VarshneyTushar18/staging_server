"use client";

import { FaCheck } from "react-icons/fa";
import Style from "./style.module.css";
import ContactForm from "@/app/components/contact/ContactForm/ContactForm";
import { CONSULTATION_FORM_ID } from "./BusinessConsultingScrollToForm";

const heroBullets = [
  "A senior consultant from your industry reviews your brief before the first call",
  "Reply within 1 business day and a free 30-minute discovery call",
  "A clear proposal with scope, timeline and expected KPI impact — no obligation",
];

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", `#${sectionId}`);
}

export default function BusinessConsultingHero() {
  return (
    <section className={Style.HeroSection} aria-labelledby="bc-hero-heading">
      <div className="container">
        <div className={Style.HeroGrid}>
          <div className={Style.HeroCopy}>
            <p className={Style.HeroBadge}>Business consulting services</p>
            <h1 id="bc-hero-heading" className={Style.HeroHeadline}>
              Fix what slows you down.{" "}
              <span className={`${Style.HeroHeadlineAccent} text-danger`}>Scale what works.</span>
            </h1>
            <p className={Style.HeroIntro}>
              Hands-on business consulting for construction, manufacturing, retail, healthcare,
              ecommerce, hospitality, technology and AI-first companies. Tell us the problem — we
              diagnose it across operations, revenue, finance, people and processes, then build the
              systems and automation that make the fix stick.
            </p>
            <ul className={Style.HeroBulletList}>
              {heroBullets.map((item) => (
                <li key={item}>
                  <FaCheck className={Style.HeroBulletIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={Style.HeroActions}>
              <a
                href="#case-studies"
                className={Style.HeroOutlineBtn}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("case-studies");
                }}
              >
                View Case Studies
              </a>
              <a
                href="#delivery-process"
                className={Style.HeroOutlineBtn}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("delivery-process");
                }}
              >
                See How We Deliver
              </a>
            </div>
            <p className={Style.HeroContactLead}>Prefer to talk now?</p>
            <p className={Style.HeroContactLine}>
              US{" "}
              <a href="tel:+15168585840" className={Style.HeroContactStrong}>
                +1-516-858-5840
              </a>{" "}
              &nbsp;&nbsp; IN{" "}
              <a href="tel:+919899675039" className={Style.HeroContactStrong}>
                +91-9899675039
              </a>{" "}
              &nbsp;&nbsp;{" "}
              <a href="mailto:info@tech2globe.com" className={Style.HeroContactStrong}>
                info@tech2globe.com
              </a>
            </p>
          </div>

          <div id={CONSULTATION_FORM_ID} className={Style.HeroFormCard}>
            <p className={`${Style.HeroFormKicker} text-danger`}>
              Free consultation · Takes 2 minutes
            </p>
            <h2 className={Style.HeroFormTitle}>Request your free consultation</h2>

            <div className={Style.HeroContactFormWrap}>
              <ContactForm
                variant="faq"
                source="business_consulting_hero"
                successRedirect="/thank-you"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
