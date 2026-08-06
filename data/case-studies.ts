import type { CaseStudy } from "@/types/portfolio";

export const caseStudies: CaseStudy[] = [
  {
    projectSlug: "repex",
    kicker: "Reliability under real-world failure",
    summary:
      "Repex is a medical record intelligence platform designed as a system, not a demo: owner-scoped data, private storage, durable work, secure identity, and explicit account lifecycle controls.",
    challenge:
      "Medical uploads and AI analysis cross slow, failure-prone boundaries. The product needed to protect private data while ensuring that retries, process crashes, duplicate delivery, or delayed model responses could not corrupt state.",
    ownership:
      "I designed and implemented the Go API, PostgreSQL model, background workers, cloud storage flows, Flutter client, infrastructure, CI safeguards, and security-critical account controls end to end.",
    architecture: [
      {
        label: "Flutter",
        detail: "Authenticated client, uploads, reports, summaries",
      },
      {
        label: "Go / Gin",
        detail: "REST boundary, validation, ownership, signed transfers",
      },
      {
        label: "PostgreSQL",
        detail: "Source of truth, jobs, leases, limits, lifecycle state",
      },
      {
        label: "Workers",
        detail: "Claim fencing, bounded retries, Gemini and push delivery",
      },
      {
        label: "GCP",
        detail: "Private objects, notifications, encrypted backups",
      },
    ],
    sections: [
      {
        title: "Make asynchronous work durable",
        body: [
          "Jobs are persisted before execution and claimed with PostgreSQL SKIP LOCKED so multiple workers can make progress without processing the same row concurrently.",
          "Leases recover abandoned work, bounded retries contain repeated failure, and claim-token fencing prevents a stale worker from completing a job after ownership has moved on.",
        ],
        bullets: [
          "Database-backed queues",
          "Lease recovery",
          "Bounded retries",
          "Claim-token fencing",
        ],
      },
      {
        title: "Keep private data private",
        body: [
          "The API enforces owner-scoped access for family profiles and reports. Clients transfer objects through short-lived signed GCS URLs rather than receiving broad storage credentials.",
          "JWT and Google OAuth flows, database-backed rate limits, encrypted backups, and explicit deactivation, restoration, and permanent erasure controls make security part of the domain model.",
        ],
        bullets: [
          "Owner-scoped authorization",
          "Signed transfers",
          "Rate limiting",
          "Secure erasure",
        ],
      },
      {
        title: "Verify the unhappy paths",
        body: [
          "The project exercises race behavior, account lifecycle invariants, security boundaries, and worker recovery in CI. Docker Compose keeps API, worker, and migration behavior reproducible.",
        ],
        bullets: [
          "72.2% Flutter coverage gate",
          "Race-tested workers",
          "Vulnerability checks",
          "Terraform-managed infrastructure",
        ],
      },
    ],
    outcomes: [
      "A coherent API and worker model for long-running AI analysis",
      "Private, owner-scoped storage and account lifecycle controls",
      "Reproducible local and cloud infrastructure with explicit migrations",
    ],
  },
  {
    projectSlug: "exkuu",
    kicker: "One product, three prediction contracts",
    summary:
      "ExKuu estimates compensation for salaried professionals, freelancers, and students while preserving role-specific profiles, explanations, valuation history, and contribution state.",
    challenge:
      "Three user types meant three forms, database shapes, feature pipelines, model artifacts, and response contracts. A silent mismatch anywhere in that chain could make a plausible-looking prediction wrong.",
    ownership:
      "I built the mobile experience, Supabase data layer, PostgreSQL policies, synthetic datasets, XGBoost training and evaluation pipeline, SHAP explanations, and FastAPI inference service.",
    architecture: [
      {
        label: "React Native",
        detail: "Role-specific forms, validation, history, credits",
      },
      {
        label: "Supabase",
        detail: "Authentication, owner-scoped RLS, PostgreSQL state",
      },
      {
        label: "FastAPI",
        detail: "Versioned feature contracts and prediction responses",
      },
      {
        label: "XGBoost",
        detail: "Three models, evaluation, confidence and percentiles",
      },
      { label: "SHAP", detail: "Human-readable factors behind each estimate" },
    ],
    sections: [
      {
        title: "Model the user, not just the number",
        body: [
          "Salaried, freelance, and student users follow different onboarding and valuation paths. Supabase stores role-specific profiles, valuation history, report credits, and contribution points under owner-scoped row-level security.",
        ],
        bullets: [
          "Three role contracts",
          "Owner-scoped RLS",
          "Valuation history",
          "Credits and contributions",
        ],
      },
      {
        title: "Evaluate without leaking the answer",
        body: [
          "The training pipeline uses exactly 9,000 synthetic rows — 3,000 per role — with leakage-aware feature engineering and held-out MAE and R² evaluation.",
          "Responses include confidence ranges, percentile estimates, and SHAP-derived explanations so the product communicates uncertainty and contributing factors rather than presenting a single opaque number.",
        ],
        bullets: [
          "Held-out evaluation",
          "MAE and R²",
          "Confidence ranges",
          "SHAP explanations",
        ],
      },
      {
        title: "Keep every layer aligned",
        body: [
          "Shared role definitions and validated request shapes keep the mobile forms, persisted records, model features, artifacts, and API responses synchronized as the product evolves.",
        ],
        bullets: [
          "Validated requests",
          "Explicit feature order",
          "Role-specific artifacts",
          "Stable response contracts",
        ],
      },
    ],
    outcomes: [
      "A complete mobile-to-model workflow for three career paths",
      "Explainable predictions with uncertainty and percentile context",
      "Persisted valuations and contribution-related product state",
    ],
    caveat:
      "The current models are trained on synthetic data. Live user data does not automatically retrain or replace those datasets. A production retraining system would require consented labelled data, validation, model versioning, monitoring, approval, and rollback.",
  },
];
