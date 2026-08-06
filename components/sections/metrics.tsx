import { Reveal } from "@/components/motion/reveal";
import { metrics } from "@/data/profile";

export function Metrics() {
  return (
    <section
      className="metrics shell"
      id="proof"
      aria-label="Engineering evidence"
    >
      {metrics.map((metric, index) => (
        <Reveal className="metric" delay={index * 0.06} key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
          <p>{metric.context}</p>
        </Reveal>
      ))}
    </section>
  );
}
