import Link from "next/link";
import BrandSection from "@/app/components/home/BrandSection/BrandSection";
import Style from "./style.module.css";
import BusinessConsultingFaq from "./BusinessConsultingFaq";
import BusinessConsultingCaseStudies from "./BusinessConsultingCaseStudies";
import BusinessConsultingPortfolio from "./BusinessConsultingPortfolio";
import BusinessConsultingQueryHandling from "./BusinessConsultingQueryHandling";
import BusinessConsultingDeliveryProcess from "./BusinessConsultingDeliveryProcess";
import BusinessConsultingCertifications from "./BusinessConsultingCertifications";
import BusinessConsultingIndustryExpertise from "./BusinessConsultingIndustryExpertise";
import BusinessConsultingLevers from "./BusinessConsultingLevers";
import BusinessConsultingStats from "./BusinessConsultingStats";
import BusinessConsultingHero from "./BusinessConsultingHero";
import ScrollToConsultationButton from "./BusinessConsultingScrollToForm";

export const metadata = {
  title: "Business Consulting Services | Tech2Globe",
  description: "",
  keywords: ["business consulting services"],
  openGraph: {
    title: "Business Consulting Services | Tech2Globe",
    siteName: "Tech2Globe Web Solutions LLP",
    description: "",
    url: "https://stagenew.tech2globe.tech/business-consulting-services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Consulting Services | Tech2Globe",
    description: "",
  },
  alternates: {
    canonical: "https://stagenew.tech2globe.tech/business-consulting-services",
  },
};

const automationCapabilities = [
  {
    title: "Workflow & RPA bots",
    description: "Data entry, reconciliations, order processing, report generation.",
  },
  {
    title: "ERP / CRM integration",
    description: "Connect sales, ops and finance so data is entered once.",
  },
  {
    title: "BI & KPI dashboards",
    description: "Live visibility on the metrics in your roadmap.",
  },
  {
    title: "AI agents & document AI",
    description: "Invoice capture, support triage, forecasting and copilots.",
  },
];

const faqs = [
  {
    question: "How long does a consulting engagement take?",
    answer:
      "Most engagements start with a 2–4 week diagnostic, followed by an implementation phase of 6–12 weeks. Larger transformations run in quarterly phases, each with its own KPIs.",
  },
  {
    question: "Do you only advise, or do you implement as well?",
    answer:
      "We do both. Many clients start with advisory and a roadmap, then move into hands-on implementation with our delivery teams. You can engage us for strategy only, or for end-to-end execution alongside your internal stakeholders.",
  },
  {
    question: "We are not sure if we need automation or AI. Can you help decide?",
    answer:
      "Yes. We run a structured diagnostic to map pain points, data readiness, and ROI potential before recommending automation, AI, or simpler process fixes. The goal is the right solution—not the trendiest one.",
  },
  {
    question: "How do you price consulting?",
    answer:
      "Engagements are typically scoped as fixed-fee diagnostics, milestone-based implementation phases, or retained advisory. Pricing depends on scope, team mix, and duration—we outline options clearly in your proposal.",
  },
  {
    question: "Which systems and tools do you work with?",
    answer:
      "We integrate with common ERPs, CRMs, cloud platforms, analytics stacks, and ecommerce/marketplace tools. We align with your existing environment rather than forcing a rip-and-replace.",
  },
  {
    question: "Can you work with teams in different time zones?",
    answer:
      "Yes. We regularly support clients across regions with overlapping working hours, async collaboration, and documented deliverables so distributed teams stay aligned.",
  },
];

export default function BusinessConsultingServices() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <BusinessConsultingHero />

      <div className={Style.BrandSectionWrap}>
        <BrandSection />
      </div>

      <BusinessConsultingStats />

      <BusinessConsultingLevers />

      <BusinessConsultingIndustryExpertise />

      <BusinessConsultingCertifications />

      <BusinessConsultingDeliveryProcess />

      <BusinessConsultingQueryHandling />

      <BusinessConsultingPortfolio />

      <BusinessConsultingCaseStudies />

      <section className={Style.AutomationSection} aria-labelledby="automation-section-heading">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-5">
              <p className={`${Style.AutomationLabel} text-danger mb-0`}>
                Consulting + automation, one team
              </p>
              <h2 id="automation-section-heading" className={Style.AutomationHeadline}>
                Not sure if you need automation? That&apos;s part of the diagnosis.
              </h2>
              <p className={Style.AutomationBody}>
                We fix the process first, then automate what&apos;s worth automating. Because
                Tech2Globe also builds software, data pipelines and AI, recommendations go straight
                into delivery — no hand-off to another vendor.
              </p>
              <ScrollToConsultationButton className={`button-red ${Style.AutomationCta}`}>
                <span>Get a Free Automation Assessment</span>
              </ScrollToConsultationButton>
            </div>
            <div className="col-lg-7">
              <div className={Style.AutomationGrid}>
                {automationCapabilities.map((item) => (
                  <div key={item.title} className={Style.AutomationCard}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BusinessConsultingFaq faqs={faqs} />

      <section className={Style.AuditCta} aria-label="Get a free audit and proposal">
        <div className="container">
          <div className={Style.AuditCtaInner}>
            <div className={Style.AuditCtaContent}>
              <h2>Get a free audit & proposal for your business</h2>
              <p>
                One conversation with a senior consultant. A clear view of where to start.
              </p>
            </div>
            <ScrollToConsultationButton className={Style.AuditCtaBtn}>
              Talk to a Consultant
            </ScrollToConsultationButton>
          </div>
        </div>
      </section>
    </>
  );
}