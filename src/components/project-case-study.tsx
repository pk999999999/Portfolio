"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { caseStudies } from "@/data/case-studies";

export default function ProjectCaseStudy({ name }: { name: string }) {
  const study = caseStudies[name];
  if (!study) return null;

  return (
    <details
      className="case-study"
      onToggle={() => {
        // Expanded cards change the positions used by the original 3D scene.
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }}
    >
      <summary aria-label={`Read ${name} ${study.approach ? "case study" : "project overview"}`}>
        <span>{study.approach ? "Project case study" : "Project overview"}</span>
        <span className="case-study-indicator" aria-hidden="true">+</span>
      </summary>
      <div className="case-study-content">
        <h4>Project goal</h4>
        <p>{study.goal}</p>
        <h4>My contribution</h4>
        <ul>{study.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
        {study.approach && <><h4>Engineering approach</h4><p>{study.approach}</p></>}
        {study.result && <><h4>{study.measurement ? "Measured result" : "What I built"}</h4><p className="case-study-result">{study.result}</p></>}
        {study.measurement && <p className="case-study-measurement">{study.measurement}</p>}
      </div>
    </details>
  );
}
