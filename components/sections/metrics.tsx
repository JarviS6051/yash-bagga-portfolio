import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import { homepageCopy } from "@/data/content";
import { metrics } from "@/data/profile";

export function Metrics() {
  return (
    <section
      className="wm-section wm-telemetry"
      id="proof"
      aria-labelledby="telemetry-title"
    >
      <div className="shell">
        <Reveal className="wm-section__intro wm-section__intro--center">
          <p className="eyebrow">{homepageCopy.telemetry.eyebrow}</p>
          <h2 id="telemetry-title">{homepageCopy.telemetry.title}</h2>
          <p>{homepageCopy.telemetry.description}</p>
        </Reveal>
        <div className="wm-telemetry__grid">
          {metrics.map((metric, index) => (
            <Reveal delay={index * 0.1} key={metric.label}>
              <TechnicalFrame
                className={`wm-metric${/\d/.test(metric.value) ? "" : " wm-metric--text"}`}
                index={`0${index + 1}`}
                label="[ VERIFIED ]"
              >
                <strong>
                  <CountUp value={metric.value} />
                </strong>
                <span>{metric.label}</span>
                <p>{metric.context}</p>
              </TechnicalFrame>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
