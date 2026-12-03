"use client";

import { useEffect, useRef, useState } from "react";
import { FaCalendarCheck, FaLaptop, FaPhoneAlt, FaShieldAlt, FaUserTie } from "react-icons/fa";
import Style from "./style.module.css";

const STEP_MS = 3500;

const deliveryStages = [
  {
    num: 1,
    timing: "Days 1–5",
    title: "Kickoff & alignment",
    body: "Confirm scope, stakeholders, access, and the KPIs that define success for this engagement.",
    output: "Signed charter & communication plan",
  },
  {
    num: 2,
    timing: "Week 1",
    title: "Discover & diagnose",
    body: "Map current processes, systems, and pain points with your team on site or remotely.",
    output: "Diagnostic report & priority list",
  },
  {
    num: 3,
    timing: "Week 2",
    title: "Design the roadmap",
    body: "Prioritise fixes, automation, and integrations with a phased plan and business case.",
    output: "Approved roadmap & backlog",
  },
  {
    num: 4,
    timing: "Weeks 3–8",
    title: "Build & automate",
    body: "Configure workflows, integrations, and dashboards — with regular demos every two weeks.",
    output: "Working builds in staging",
  },
  {
    num: 5,
    timing: "Weeks 9–10",
    title: "Test & enable",
    body: "UAT, training, and cutover rehearsal so teams are confident before go-live.",
    output: "Signed test pack & training assets",
  },
  {
    num: 6,
    timing: "Week 11+",
    title: "Go-live & improve",
    body: "Hypercare, tuning, and monthly reviews so improvements stick after launch.",
    output: "Live system & success dashboard",
  },
];

const governancePointers = [
  {
    label: "Weekly status call",
    icon: FaPhoneAlt,
  },
  {
    label: "Sprint demo every 2 weeks",
    icon: FaLaptop,
  },
  {
    label: "Monthly steering review",
    icon: FaCalendarCheck,
  },
  {
    label: "Change control — no surprise costs",
    icon: FaShieldAlt,
  },
  {
    label: "One dedicated engagement manager",
    icon: FaUserTie,
  },
];

function getCircleClass(index, activeIndex) {
  if (index === activeIndex) {
    return index === deliveryStages.length - 1
      ? Style.DeliveryCircleSuccess
      : Style.DeliveryCircleHighlight;
  }
  return Style.DeliveryCircleDefault;
}

function getCardClass(index, activeIndex) {
  if (index !== activeIndex) {
    return Style.DeliveryCardDefault;
  }
  return index === deliveryStages.length - 1
    ? Style.DeliveryCardSuccess
    : Style.DeliveryCardHighlight;
}

export default function BusinessConsultingDeliveryProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [isMobileTimeline, setIsMobileTimeline] = useState(false);
  const stageRefs = useRef([]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionEnabled(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobileTimeline(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobileTimeline) {
      return undefined;
    }

    const observers = [];
    const observerOptions = {
      root: null,
      rootMargin: "-32% 0px -48% 0px",
      threshold: [0, 0.25, 0.5],
    };

    deliveryStages.forEach((_, index) => {
      const node = stageRefs.current[index];
      if (!node) {
        return;
      }
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(index);
          }
        });
      }, observerOptions);
      observer.observe(node);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [isMobileTimeline]);

  useEffect(() => {
    if (!motionEnabled || isMobileTimeline) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % deliveryStages.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [motionEnabled, isMobileTimeline]);

  const progressPercent = (activeIndex / (deliveryStages.length - 1)) * 100;

  return (
    <section
      className={Style.DeliverySection}
      id="delivery-process"
      aria-labelledby="delivery-process-heading"
    >
      <div className="container">
        <div className={Style.DeliveryHeader}>
          <p className={`${Style.DeliveryLabel} text-danger`}>How we deliver</p>
          <h2 id="delivery-process-heading" className={Style.DeliveryTitle}>
            Our project delivery process
          </h2>
          <p className={Style.DeliveryLead}>
            A six-stage path from kickoff to go-live — with clear outputs, demos, and governance at
            every step.
          </p>
        </div>

        <div
          className={Style.DeliveryTimelineWrap}
          onMouseEnter={() => motionEnabled && setMotionEnabled(false)}
          onMouseLeave={() => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            setMotionEnabled(true);
          }}
        >
          <div className={Style.DeliveryTimelineLineTrack} aria-hidden="true">
            <span className={Style.DeliveryTimelineLineBg} />
            <span
              className={Style.DeliveryTimelineLineProgress}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className={Style.DeliveryTimelineVerticalTrack} aria-hidden="true">
            <span className={Style.DeliveryTimelineVerticalBg} />
            <span
              className={Style.DeliveryTimelineVerticalProgress}
              style={{ height: `${progressPercent}%` }}
            />
          </div>
          <div className={Style.DeliveryTimeline}>
            {deliveryStages.map((stage, index) => (
              <button
                type="button"
                key={stage.num}
                ref={(node) => {
                  stageRefs.current[index] = node;
                }}
                className={`${Style.DeliveryStage} ${
                  index === activeIndex ? Style.DeliveryStageActive : ""
                }`}
                onClick={() => {
                  setActiveIndex(index);
                  if (isMobileTimeline) {
                    stageRefs.current[index]?.scrollIntoView({
                      behavior: motionEnabled ? "smooth" : "auto",
                      block: "center",
                    });
                  }
                }}
                aria-current={index === activeIndex ? "step" : undefined}
                aria-label={`Step ${stage.num}: ${stage.title}`}
              >
                <div className={`${Style.DeliveryCircle} ${getCircleClass(index, activeIndex)}`}>
                  {String(stage.num).padStart(2, "0")}
                </div>
                <div className={`${Style.DeliveryCard} ${getCardClass(index, activeIndex)}`}>
                  <span className={Style.DeliveryTiming}>{stage.timing}</span>
                  <h3 className={Style.DeliveryCardTitle}>{stage.title}</h3>
                  <p className={Style.DeliveryCardBody}>{stage.body}</p>
                  <p className={Style.DeliveryCardOutput}>
                    <strong>Output:</strong> {stage.output}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={Style.DeliveryGovernance} aria-label="Governance throughout">
          <p className={Style.DeliveryGovernanceKicker}>Governance throughout</p>
          <div className={Style.DeliveryGovernanceGrid}>
            {governancePointers.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className={Style.DeliveryGovernancePointer}>
                  <Icon className={Style.DeliveryGovernanceIcon} aria-hidden="true" />
                  <span className={Style.DeliveryGovernancePointerText}>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}