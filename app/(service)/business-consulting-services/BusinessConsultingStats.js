import Style from "./style.module.css";

const stats = [
  {
    value: "14",
    suffix: "+",
    label: "Years of delivery experience",
  },
  {
    value: "12K",
    suffix: "+",
    label: "Successful projects",
  },
  {
    value: "98",
    suffix: "%",
    label: "Customer satisfaction",
  },
  {
    value: "25",
    suffix: "+",
    label: "Countries served",
  },
];

export default function BusinessConsultingStats() {
  return (
    <section className={Style.StatsBar} aria-label="Company highlights">
      <div className="container">
        <ul className={Style.StatsBarList}>
          {stats.map((item) => (
            <li key={item.label} className={Style.StatsBarItem}>
              <p className={Style.StatsBarValue}>
                <span className={Style.StatsBarNumber}>{item.value}</span>
                <span className={`${Style.StatsBarSuffix} text-danger`}>{item.suffix}</span>
              </p>
              <p className={Style.StatsBarLabel}>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}