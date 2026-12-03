"use client";

import Link from "next/link";
import { useState } from "react";
import { FaCheck, FaCircle } from "react-icons/fa";
import Style from "./style.module.css";
import ScrollToConsultationButton from "./BusinessConsultingScrollToForm";
import { industryExpertiseItems } from "./industryExpertiseData";

function IndustryDetailBannerHeader({ consultingLabel, headline, theme, icon: HeaderIcon }) {
  return (
    <div className={`${Style.IndustryDetailBanner} ${Style[`IndustryBanner${theme}`]}`}>
      <HeaderIcon className={Style.IndustryBannerIcon} aria-hidden="true" />
      <div>
        <p className={Style.IndustryBannerLabel}>{consultingLabel}</p>
        <h3 className={Style.IndustryBannerHeadline}>{headline}</h3>
      </div>
    </div>
  );
}

function IndustryKpiPills({ kpis }) {
  return (
    <ul className={Style.IndustryKpiList}>
      {kpis.map((kpi) => (
        <li key={kpi}>
          <span className={Style.IndustryKpiPill}>{kpi}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BusinessConsultingIndustryExpertise() {
  const [activeId, setActiveId] = useState(industryExpertiseItems[0].id);

  const active =
    industryExpertiseItems.find((item) => item.id === activeId) ?? industryExpertiseItems[0];
  const Icon = active.icon;

  return (
    <section
      className={Style.IndustrySection}
      id="industry-expertise"
      aria-labelledby="industry-expertise-heading"
    >
      <div className="container">
        <p className={`${Style.IndustryLabel} text-danger`}>Industry expertise</p>
        <h2 id="industry-expertise-heading" className={Style.IndustryTitle}>
          Consulting built around how your industry actually runs
        </h2>
        <p className={Style.IndustryLead}>
          Select an industry to see the problems we solve most often, how we approach them and the
          KPIs we&apos;re measured on.
        </p>

        <div className={Style.IndustryGrid} role="tablist" aria-label="Industries">
          {industryExpertiseItems.map((item) => {
            const CardIcon = item.icon;
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${Style.IndustryCard} ${Style[`IndustryCard${item.theme}`]} ${
                  isActive ? Style.IndustryCardActive : ""
                }`}
                onClick={() => setActiveId(item.id)}
              >
                {isActive ? <span className={Style.IndustrySelectedBadge}>Selected</span> : null}
                <CardIcon className={Style.IndustryCardIcon} aria-hidden="true" />
                <span className={Style.IndustryCardTitle}>{item.title}</span>
                <span className={Style.IndustryCardTags}>{item.tags}</span>
              </button>
            );
          })}
        </div>

        <article
          className={Style.IndustryDetail}
          role="tabpanel"
          aria-labelledby="industry-expertise-heading"
        >
          <IndustryDetailBannerHeader
            consultingLabel={active.consultingLabel}
            headline={active.headline}
            theme={active.theme}
            icon={Icon}
          />

          <div className={Style.IndustryDetailBody}>
            <div className={Style.IndustryDetailMain}>
              <p className={Style.IndustryDetailIntro}>{active.intro}</p>

              <div className={Style.IndustryDetailColumns}>
                <div>
                  <h3 className={Style.IndustryDetailListTitle}>Challenges we solve</h3>
                  <ul className={Style.IndustryDetailList}>
                    {active.challenges.map((line) => (
                      <li key={line}>
                        <FaCircle className={Style.IndustryBulletIcon} aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={Style.IndustryDetailListTitle}>How we help</h3>
                  <ul className={Style.IndustryDetailList}>
                    {active.howWeHelp.map((line) => (
                      <li key={line}>
                        <FaCheck className={Style.IndustryCheckIcon} aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <aside className={Style.IndustryDetailAside}>
              <h3 className={Style.IndustryAsideTitle}>KPIs we move</h3>
              <IndustryKpiPills kpis={active.kpis} />

              <h3 className={Style.IndustryAsideTitle}>Featured result</h3>
              <div className={Style.IndustryFeaturedBlock}>
                {active.featuredHighlight ? (
                  <>
                    <span className={`${Style.IndustryFeaturedHighlight} text-danger`}>
                      {active.featuredHighlight}
                    </span>
                    <span className={Style.IndustryFeaturedRest}>{active.featuredResult}</span>
                  </>
                ) : (
                  <span className={Style.IndustryFeaturedRest}>{active.featuredResult}</span>
                )}
              </div>
              <Link href={active.caseStudyHref} className={Style.IndustryCaseLink}>
                {active.caseStudyLabel}
              </Link>

              <ScrollToConsultationButton className={`button-red ${Style.IndustryCta}`}>
                <span>{active.ctaLabel}</span>
              </ScrollToConsultationButton>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}