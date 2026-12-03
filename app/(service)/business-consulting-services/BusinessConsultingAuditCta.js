import Style from "./style.module.css";
import ScrollToConsultationButton from "./BusinessConsultingScrollToForm";

export default function BusinessConsultingAuditCta() {
  return (
    <section className={Style.AuditCta} aria-label="Get a free audit and proposal">
      <div className="container">
        <div className={Style.AuditCtaInner}>
          <div className={Style.AuditCtaContent}>
            <h2>Get a free audit &amp; proposal for your business</h2>
            <p>One conversation with a senior consultant. A clear view of where to start.</p>
          </div>
          <ScrollToConsultationButton className={Style.AuditCtaBtn}>
            Talk to a Consultant
          </ScrollToConsultationButton>
        </div>
      </div>
    </section>
  );
}
