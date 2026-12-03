import {
  FaChartBar,
  FaChartLine,
  FaCogs,
  FaProjectDiagram,
  FaRobot,
  FaUsers,
} from "react-icons/fa";
import Style from "./style.module.css";

const consultingLevers = [
  {
    title: "Operations Consulting",
    description:
      "Lean operating models, capacity and scheduling, supply chain and inventory, quality systems, vendor management and SOPs.",
    kpis: "cycle time · cost per unit · OTIF · utilisation",
    icon: FaCogs,
  },
  {
    title: "Revenue & Growth",
    description:
      "Go-to-market strategy, pricing and packaging, sales process and RevOps, marketplace and channel growth, customer retention.",
    kpis: "revenue growth · win rate · CAC · retention",
    icon: FaChartLine,
  },
  {
    title: "Finance & Profitability",
    description:
      "Unit economics, cost optimisation, cash flow and working capital, budgeting and forecasting, faster month-end close and reporting.",
    kpis: "gross margin · DSO · close time · EBITDA",
    icon: FaChartBar,
  },
  {
    title: "People & Organisation",
    description:
      "Org design, roles and accountability (RACI), hiring and onboarding, performance frameworks, offshore team setup and change management.",
    kpis: "revenue per FTE · attrition · time-to-hire",
    icon: FaUsers,
  },
  {
    title: "Business Process Re-engineering",
    description:
      "End-to-end process mapping, bottleneck removal, order-to-cash and procure-to-pay redesign, documentation, controls and compliance.",
    kpis: "handoffs · error rate · throughput · SLA",
    icon: FaProjectDiagram,
  },
  {
    title: "Technology, Automation & AI",
    description:
      "Digital transformation roadmaps, ERP/CRM selection and integration, workflow automation (RPA), BI dashboards and practical AI agents.",
    kpis: "hours automated · data accuracy · payback period",
    icon: FaRobot,
  },
];

export default function BusinessConsultingLevers() {
  return (
    <section
      className={Style.LeversSection}
      id="consulting-levers"
      aria-labelledby="consulting-levers-heading"
    >
      <div className="container">
        <p className={`${Style.LeversLabel} text-danger`}>What we consult on</p>
        <h2 id="consulting-levers-heading" className={Style.LeversTitle}>
          Six levers that move the P&amp;L
        </h2>
        <p className={Style.LeversLead}>
          Most growth problems don&apos;t live in one department. We look across all six, find the
          constraint, and fix it end-to-end — strategy through to the tools your team uses every
          day.
        </p>

        <div className={Style.LeversGrid}>
          {consultingLevers.map((lever) => {
            const Icon = lever.icon;
            return (
              <article key={lever.title} className={Style.LeverCard}>
                <div className={Style.LeverIconWrap}>
                  <Icon className={Style.LeverIcon} aria-hidden="true" />
                </div>
                <h3 className={Style.LeverCardTitle}>{lever.title}</h3>
                <p className={Style.LeverCardBody}>{lever.description}</p>
                <p className={Style.LeverCardKpis}>
                  <strong>KPIs:</strong> {lever.kpis}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}