"use client";

export const CONSULTATION_FORM_ID = "free-consultation";

export function scrollToConsultationForm() {
  const target = document.getElementById(CONSULTATION_FORM_ID);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", `#${CONSULTATION_FORM_ID}`);
}

export default function ScrollToConsultationButton({ className, children }) {
  return (
    <a
      href={`#${CONSULTATION_FORM_ID}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToConsultationForm();
      }}
    >
      {children}
    </a>
  );
}