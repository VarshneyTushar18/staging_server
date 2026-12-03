import { FaCheck } from "react-icons/fa";
import ScrollToConsultationButton from "./BusinessConsultingScrollToForm";
import Style from "./style.module.css";

const automatedItems = [
  "Mobile timesheets",
  "Automated progress claims",
  "Live job-profit dashboard",
  "Subcontractor invoice matching",
  "Finance integration",
];

const resultHighlights = [
  {
    value: "Fewer losses",
    label: "Overruns flagged while the job is live — not after closeout",
    highlight: true,
  },
  {
    value: "Healthier margins",
    label: "Every variation captured, approved and billed",
    highlight: true,
  },
  {
    value: "Faster cash flow",
    label: "Progress claims out on time, reminders sent automatically",
    highlight: false,
  },
  {
    value: "Less admin",
    label: "Site teams back on the tools, not buried in paperwork",
    highlight: false,
  },
];

function ConstructionIllustration() {
  return (
    <svg
      className={Style.PortfolioIllustration}
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M55 130 L95 95 L135 130 Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <rect x="62" y="130" width="66" height="42" stroke="white" strokeWidth="2" opacity="0.9" />
      <rect x="74" y="142" width="16" height="18" stroke="white" strokeWidth="1.5" opacity="0.75" />
      <rect x="100" y="142" width="16" height="18" stroke="white" strokeWidth="1.5" opacity="0.75" />
      <path
        d="M155 130 L205 88 L255 130 Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <rect x="168" y="130" width="74" height="42" stroke="white" strokeWidth="2" opacity="0.9" />
      <rect x="182" y="142" width="18" height="18" stroke="white" strokeWidth="1.5" opacity="0.75" />
      <rect x="212" y="142" width="18" height="18" stroke="white" strokeWidth="1.5" opacity="0.75" />
      <path d="M30 172 H250" stroke="white" strokeWidth="2" opacity="0.45" />
    </svg>
  );
}

export default function BusinessConsultingPortfolio() {
  return (
    <section
      className={Style.PortfolioSection}
      id="portfolio"
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        <div className={Style.PortfolioIntro}>
          <p className={`${Style.PortfolioLabel} text-danger`}>Portfolio &amp; case studies</p>
          <h2 id="portfolio-heading" className={Style.PortfolioTitle}>
            The results we commit to
          </h2>
          <p className={Style.PortfolioLead}>
            Every engagement links recommendations to measurable KPIs — margin, cash, throughput, or
            operating cost — so leadership can track progress quarter by quarter, not just at project
            close.
          </p>
          <p className={Style.PortfolioNotice} role="note">
            Cards marked &lsquo;Sample&rsquo; are illustrative — swap in real client stories before
            launch.
          </p>
        </div>

        <article className={Style.FeaturedCaseStudy}>
          <div className={Style.FeaturedCaseStudyVisual}>
            <div className={Style.FeaturedCaseStudyBadges}>
              <span className={Style.FeaturedBadgePrimary}>Featured case study</span>
              <span className={Style.FeaturedBadgeOutline}>Construction · Australia</span>
            </div>
            <ConstructionIllustration />
            <div className={Style.FeaturedClientBlock}>
              <p className={Style.FeaturedClientLabel}>Client</p>
              <p className={Style.FeaturedClientName}>Residential &amp; commercial builder</p>
              <p className={Style.FeaturedClientMeta}>
                Sydney, NSW, Australia · multiple live sites running in parallel
              </p>
            </div>
          </div>

          <div className={Style.FeaturedCaseStudyContent}>
            <p className={`${Style.FeaturedTagline} text-danger`}>
              Business automation · Loss reduction · Profitability
            </p>
            <h3 className={Style.FeaturedHeading}>
              How an Australian builder automated its operations to stop project losses and grow profit
            </h3>

            <div className={Style.FeaturedColumns}>
              <div>
                <h4 className={Style.FeaturedColumnTitle}>The challenge</h4>
                <p className={Style.FeaturedColumnText}>
                  Margin leaked on fixed-price jobs. Timesheets, variations and subcontractor invoices
                  were reconciled manually, so leadership rarely saw true job profit until month-end
                  closed.
                </p>
              </div>
              <div>
                <h4 className={Style.FeaturedColumnTitle}>What we automated</h4>
                <ul className={Style.FeaturedList}>
                  {automatedItems.map((item) => (
                    <li key={item}>
                      <FaCheck className={`${Style.FeaturedCheck} text-danger`} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={Style.FeaturedResults}>
              {resultHighlights.map((item) => (
                <div
                  key={item.value}
                  className={`${Style.FeaturedResultItem} ${
                    item.highlight ? Style.FeaturedResultItemAccent : Style.FeaturedResultItemNavy
                  }`}
                >
                  <span
                    className={`${Style.FeaturedResultValue}${
                      item.highlight ? " text-danger" : ` ${Style.FeaturedResultValueNavy}`
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className={Style.FeaturedResultLabel}>{item.label}</span>
                </div>
              ))}
            </div>

            <div className={Style.FeaturedPromise}>
              <span className={`${Style.FeaturedPromiseLead} text-danger`}>Our promise to builders:</span>
              <span className={Style.FeaturedPromiseText}>
                live job profitability you can act on every week — not a report that arrives after the
                job is closed and the money is gone.
              </span>
            </div>

            <ScrollToConsultationButton className={`button-red ${Style.FeaturedCta}`}>
              <span>Discuss a similar project</span>
            </ScrollToConsultationButton>

            <p className={Style.FeaturedFootnote}>
              Rolled out in phases with no disruption to live sites · Works with your existing
              accounting and project tools
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}