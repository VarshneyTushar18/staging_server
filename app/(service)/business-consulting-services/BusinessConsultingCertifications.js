import Image from "next/image";
import Link from "next/link";
import Style from "./style.module.css";

const certificationItems = [
  {
    title: "ISO 9001:2015",
    description:
      "Quality management — documented, repeatable delivery on every engagement.",
    src: "/images/ISO_9001-2015.webp",
    alt: "ISO 9001:2015 certification",
  },
  {
    title: "ISO/IEC 27001",
    description:
      "Information security — your financial and operational data stays protected.",
    src: "/images/iso-iec.webp",
    alt: "ISO/IEC 27001 certification",
  },
  {
    title: "CMMI Level 3",
    description:
      "Process maturity — defined, measured and continuously improved ways of working.",
    src: "/images/cmmi3.webp",
    alt: "CMMI Level 3 certification",
  },
  {
    title: "Go Global Awards",
    description:
      "Recognised for excellence in IT, ecommerce and digital services worldwide.",
    src: "/images/our-partnerships/t2g-certificate-gp-global.jpg",
    alt: "Go Global Awards",
  },
  {
    title: "Clutch Top-Rated",
    description: "5.0 rating from 45+ verified client reviews.",
    src: "/images/homepage/stats-clutch.png",
    alt: "Clutch Top-Rated",
    imageContain: true,
  },
  {
    title: "GoodFirms",
    description: "5.0 rating from 30+ client reviews on the B2B research platform.",
    src: "/images/homepage/stats-goodfirm.png",
    alt: "GoodFirms",
    imageContain: true,
  },
  {
    title: "Payoneer Service Provider",
    description:
      "Helping businesses manage international payments and cross-border finance.",
    src: "/images/our-partnerships/awards-2.jpg",
    alt: "Payoneer Service Provider",
  },
  {
    title: "Shopify Solution Partner",
    description: "Building and optimising Shopify stores for ecommerce growth.",
    src: "/images/our-partnerships/awards-3.jpg",
    alt: "Shopify Solution Partner",
  },
];

export default function BusinessConsultingCertifications() {
  return (
    <section
      className={Style.CertSection}
      aria-labelledby="certifications-section-heading"
    >
      <div className="container">
        <div className={Style.CertHeader}>
          <div className={Style.CertHeaderIntro}>
            <p className={`${Style.CertLabel} text-danger`}>Certifications &amp; recognition</p>
            <h2 id="certifications-section-heading" className={Style.CertTitle}>
              Certified processes. Protected data. Proven delivery.
            </h2>
            <p className={Style.CertLead}>
              The same standards we help clients build into their businesses are the ones we&apos;re
              independently certified on.
            </p>
          </div>
          <div className={Style.CertHeaderAction}>
            <Link href="/our-partnerships" className={Style.CertPartnershipsLink}>
              View all partnerships
            </Link>
          </div>
        </div>

        <div className={Style.CertGrid}>
          {certificationItems.map((item) => (
            <article key={item.title} className={Style.CertCard}>
              <div
                className={`${Style.CertCardMedia} ${
                  item.imageContain ? Style.CertCardMediaContain : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.imageContain ? 120 : 88}
                  height={item.imageContain ? 48 : 88}
                  className={Style.CertCardImage}
                />
              </div>
              <div className={Style.CertCardBody}>
                <h3 className={Style.CertCardTitle}>{item.title}</h3>
                <p className={Style.CertCardDesc}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}