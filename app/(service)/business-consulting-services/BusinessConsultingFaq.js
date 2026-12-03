"use client";

import { useState } from "react";
import Style from "./style.module.css";

export default function BusinessConsultingFaq({ faqs }) {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (index) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section className={Style.FaqSection} id="faqs" aria-labelledby="business-consulting-faq-heading">
      <div className="container">
        <div className={Style.FaqHeader}>
          <p className={`${Style.FaqLabel} text-danger`}>FAQS</p>
          <h2 id="business-consulting-faq-heading" className={Style.FaqTitle}>
            Questions decision-makers ask us
          </h2>
        </div>

        <div className={Style.FaqList} role="list">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={faq.question}
                className={`${Style.FaqItem}${isOpen ? ` ${Style.FaqItemOpen}` : ""}`}
                role="listitem"
              >
                <button
                  type="button"
                  className={Style.FaqQuestion}
                  aria-expanded={isOpen}
                  aria-controls={`bc-faq-answer-${index}`}
                  id={`bc-faq-question-${index}`}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.question}</span>
                  <span className={`${Style.FaqToggle} text-danger`} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`bc-faq-answer-${index}`}
                    className={Style.FaqAnswer}
                    role="region"
                    aria-labelledby={`bc-faq-question-${index}`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}