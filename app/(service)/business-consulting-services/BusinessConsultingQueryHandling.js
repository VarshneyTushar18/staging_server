import { FaRedo } from "react-icons/fa";
import Style from "./style.module.css";

const intakeChannels = ["Email", "Phone", "Microsoft Teams", "Client portal"];

const routingLanes = [
  {
    label: "Business question",
    owner: "Engagement manager",
    detail: "Answers or brings in the right consultant",
  },
  {
    label: "Technical issue",
    owner: "Delivery team",
    detail: "Fixes, tests and logs the root cause",
  },
  {
    label: "Change request",
    owner: "Impact assessment",
    detail: "Cost & timeline quoted → you approve before work starts",
  },
];

const priorities = [
  {
    code: "P1",
    title: "Critical — business stopped",
    detail: "Immediate response · fix or workaround as top priority",
    variant: "critical",
  },
  {
    code: "P2",
    title: "High — major feature affected",
    detail: "Same-day response · fast-tracked resolution",
    variant: "high",
  },
  {
    code: "P3",
    title: "Normal — question or minor issue",
    detail: "Next-business-day response · scheduled resolution",
    variant: "normal",
  },
];

const escalationSteps = [
  "Engagement manager",
  "Head of delivery",
  "Director / leadership",
];

function FlowArrow() {
  return (
    <div className={Style.QueryFlowArrow} aria-hidden="true">
      <span className={Style.QueryFlowArrowLine} />
      <span className={Style.QueryFlowArrowHead} />
    </div>
  );
}

function ForkConnector() {
  return (
    <svg
      className={Style.QueryForkSvg}
      viewBox="0 0 360 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M180 0 V14 M60 14 H300 M60 14 V32 M180 14 V32 M300 14 V32"
        stroke="#64748b"
        strokeWidth="2"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MergeConnector() {
  return (
    <svg
      className={Style.QueryMergeSvg}
      viewBox="0 0 360 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M60 0 V14 M180 0 V14 M300 0 V14 M60 14 H300 M180 14 V32"
        stroke="#64748b"
        strokeWidth="2"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function BusinessConsultingQueryHandling() {
  return (
    <section
      className={Style.QuerySection}
      id="query-handling"
      aria-labelledby="query-handling-heading"
    >
      <div className="container">
        <div className={Style.QueryHeader}>
          <p className={`${Style.QueryLabel} text-danger`}>Query handling</p>
          <h2 id="query-handling-heading" className={Style.QueryTitle}>
            How we handle your queries and change requests
          </h2>
          <p className={Style.QueryLead}>
            Every question gets a ticket, an owner and a response time — during the project and after
            go-live.
          </p>
        </div>

        <div className={Style.QueryLayout}>
          <div className={Style.QueryFlow}>
            <div className={Style.QueryFlowTrack}>
            <div className={Style.QueryChannels}>
              {intakeChannels.map((channel) => (
                <span key={channel} className={Style.QueryChannelPill}>
                  {channel}
                </span>
              ))}
            </div>

            <FlowArrow />

            <div className={`${Style.QueryStep} ${Style.QueryStepNeutral}`}>
              <p className={Style.QueryStepTitle}>1 · Query received &amp; logged</p>
              <p className={Style.QueryStepText}>
                Ticket ID shared and acknowledged promptly — you always know who owns it
              </p>
            </div>

            <FlowArrow />

            <div className={`${Style.QueryStep} ${Style.QueryStepAccent}`}>
              <p className={Style.QueryStepTitle}>
                <span className={Style.QueryDiamond} aria-hidden="true">
                  ◇
                </span>{" "}
                2 · Triage &amp; prioritise
              </p>
              <p className={Style.QueryStepText}>
                Classified P1 / P2 / P3 and routed to the right owner
              </p>
            </div>

            <FlowArrow />

            <div className={Style.QueryForkBlock}>
              <ForkConnector />
              <div className={Style.QueryRoutingGrid}>
                {routingLanes.map((lane) => (
                  <div key={lane.label} className={Style.QueryRoutingCard}>
                    <p className={`${Style.QueryRoutingLabel} text-danger`}>{lane.label}</p>
                    <p className={Style.QueryRoutingOwner}>{lane.owner}</p>
                    <p className={Style.QueryRoutingDetail}>{lane.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <MergeConnector />
            <div className={Style.QueryMergeMobileArrow}>
              <FlowArrow />
            </div>

            <div className={`${Style.QueryStep} ${Style.QueryStepNeutral}`}>
              <p className={Style.QueryStepTitle}>3 · Resolve &amp; confirm with you</p>
              <p className={Style.QueryStepText}>
                Solution shared with an update on the ticket
              </p>
            </div>

            <FlowArrow />

            <div className={`${Style.QueryStep} ${Style.QueryStepSuccess}`}>
              <p className={Style.QueryStepTitle}>4 · Close, capture feedback, learn</p>
              <p className={Style.QueryStepText}>
                Recurring issues reviewed monthly to prevent repeats
              </p>
            </div>

            <p className={Style.QueryFlowFooter}>
              <FaRedo className={`${Style.QueryFlowFooterIcon} text-danger`} aria-hidden="true" />
              <span>
                <strong className={Style.QueryFlowFooterLead}>Not resolved?</strong> The ticket
                reopens and escalates automatically to the next level.
              </span>
            </p>
            </div>
          </div>

          <aside className={Style.QuerySidebar}>
            <div className={Style.QueryCommitments}>
              <h3 className={Style.QueryCommitmentsTitle}>Response commitments</h3>
              {priorities.map((item) => (
                <div key={item.code} className={Style.QueryPriorityRow}>
                  <span
                    className={`${Style.QueryPriorityBadge} ${
                      item.variant === "critical"
                        ? Style.QueryPriorityBadgeCritical
                        : item.variant === "high"
                          ? Style.QueryPriorityBadgeHigh
                          : Style.QueryPriorityBadgeNormal
                    }`}
                  >
                    {item.code}
                  </span>
                  <div className={Style.QueryPriorityContent}>
                    <p className={Style.QueryPriorityTitle}>{item.title}</p>
                    <p className={Style.QueryPriorityDetail}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={Style.QueryEscalation}>
              <h3 className={Style.QueryEscalationTitle}>Escalation path</h3>
              <ol className={Style.QueryEscalationList}>
                {escalationSteps.map((step, index) => (
                  <li key={step}>
                    <span className={Style.QueryEscalationNumber}>{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}