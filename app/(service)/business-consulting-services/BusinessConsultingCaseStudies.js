"use client";

import { useMemo, useState } from "react";
import Style from "./style.module.css";
import { caseStudies, caseStudyTabs } from "./caseStudiesData";

export default function BusinessConsultingCaseStudies() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleStudies = useMemo(() => {
    if (activeTab === "all") {
      return caseStudies;
    }
    return caseStudies.filter((study) => study.category === activeTab);
  }, [activeTab]);

  return (
    <section
      className={Style.CaseStudiesSection}
      id="case-studies"
      aria-labelledby="case-studies-heading"
    >
      <div className="container">
        <h2 id="case-studies-heading" className={Style.CaseStudiesTitle}>
          More results across industries
        </h2>

        <div className={Style.CaseStudiesTabs} role="tablist" aria-label="Filter by industry">
          {caseStudyTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${Style.CaseStudyTab}${isActive ? ` ${Style.CaseStudyTabActive}` : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className={Style.CaseStudiesGrid} role="tabpanel">
          {visibleStudies.map((study) => (
            <article key={study.id} className={Style.CaseStudyCard}>
              <div className={Style.CaseStudyCardHeader}>
                <span className={`${Style.CaseStudyHeaderIndustry} text-danger`}>
                  {study.headerIndustry}
                </span>
                <span className={Style.CaseStudyHeaderFocus}>{study.headerFocus}</span>
              </div>

              <div className={Style.CaseStudyCardBody}>
                <p className={Style.CaseStudyTag}>{study.tag}</p>
                <h3 className={Style.CaseStudyCardTitle}>{study.title}</h3>
                <p className={Style.CaseStudyClient}>
                  <strong>Client:</strong> {study.client}
                </p>

                <p className={`${Style.CaseStudySectionLabel} text-danger`}>Challenge</p>
                <p className={Style.CaseStudyText}>{study.challenge}</p>

                <p className={`${Style.CaseStudySectionLabel} text-danger`}>What we did</p>
                <p className={Style.CaseStudyText}>{study.whatWeDid}</p>

                <div className={Style.CaseStudyStats}>
                  {study.stats.map((stat, statIndex) => (
                    <div key={stat.label} className={Style.CaseStudyStat}>
                      <span
                        className={`${Style.CaseStudyStatValue}${
                          statIndex === 0 ? " text-danger" : ` ${Style.CaseStudyStatValueNavy}`
                        }`}
                      >
                        {stat.value}
                      </span>
                      <span className={Style.CaseStudyStatLabel}>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}