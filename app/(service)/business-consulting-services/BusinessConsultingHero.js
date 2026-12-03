"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FaCheck } from "react-icons/fa";
import Style from "./style.module.css";
import { CONSULTATION_FORM_ID } from "./BusinessConsultingScrollToForm";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const heroBullets = [
  "A senior consultant from your industry reviews your brief before the first call",
  "Reply within 1 business day and a free 30-minute discovery call",
  "A clear proposal with scope, timeline and expected KPI impact — no obligation",
];

const consultingAreaOptions = [
  "Operations",
  "Revenue & Sales",
  "Finance",
  "People & HR",
  "Business Processes",
  "Technology & IT",
  "Supply Chain",
  "Customer Experience",
];

const industryOptions = [
  "Construction",
  "Manufacturing",
  "Retail",
  "Healthcare",
  "Ecommerce",
  "Hospitality",
  "Technology",
  "AI & AI-first",
  "Other",
];

const roleOptions = ["Owner / CEO", "COO / Operations", "CFO / Finance", "CTO / IT", "Other"];
const sizeOptions = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];
const startOptions = ["Immediately", "Within 1 month", "1–3 months", "3+ months", "Exploring"];
const budgetOptions = [
  "Under $10k",
  "$10k–$25k",
  "$25k–$50k",
  "$50k–$100k",
  "$100k+",
  "Not sure yet",
];

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", `#${sectionId}`);
}

const initialForm = {
  fullName: "",
  workEmail: "",
  phone: "",
  company: "",
  role: "",
  companySize: "",
  industry: "",
  problem: "",
  startWhen: "",
  budget: "",
  automationNeed: "",
  agree: false,
};

export default function BusinessConsultingHero() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [consultingAreas, setConsultingAreas] = useState([]);
  const [errors, setErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const renderTurnstile = () => {
      if (!isMounted || !window.turnstile || !turnstileRef.current || widgetIdRef.current) {
        return;
      }
      try {
        widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
          sitekey: "0x4AAAAAACu4Eb4Q25bWJD9B",
          theme: "light",
          callback: (token) => setCaptchaToken(token),
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": () => setCaptchaToken(""),
        });
      } catch (error) {
        console.error("Turnstile render error:", error);
      }
    };

    if (!window.turnstile) {
      const existingScript = document.querySelector('script[src*="turnstile"]');
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.onload = renderTurnstile;
        document.body.appendChild(script);
      } else {
        existingScript.addEventListener("load", renderTurnstile);
      }
    } else {
      renderTurnstile();
    }

    return () => {
      isMounted = false;
      try {
        if (window.turnstile && widgetIdRef.current !== null) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      } catch (error) {
        console.error("Turnstile cleanup error:", error);
      }
    };
  }, []);

  const toggleArea = (area) => {
    setConsultingAreas((current) =>
      current.includes(area) ? current.filter((a) => a !== area) : [...current, area],
    );
  };

  const setAutomationNeed = (value) => {
    setForm((prev) => ({ ...prev, automationNeed: value }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const next = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.fullName.trim()) next.fullName = "Required";
    if (!form.workEmail.trim()) next.workEmail = "Required";
    else if (!emailRegex.test(form.workEmail)) next.workEmail = "Enter a valid email";
    if (!form.company.trim()) next.company = "Required";
    if (!form.industry) next.industry = "Required";
    if (!form.problem.trim()) next.problem = "Required";
    if (!form.agree) next.agree = "Please agree to be contacted";
    if (!form.automationNeed) next.automationNeed = "Please select an option";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!captchaToken) {
      alert("Please complete captcha");
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "") || "0000000";
    const messageLines = [
      `Company: ${form.company}`,
      form.role ? `Role: ${form.role}` : null,
      form.companySize ? `Company size: ${form.companySize}` : null,
      `Industry: ${form.industry}`,
      consultingAreas.length
        ? `Consulting areas: ${consultingAreas.join(", ")}`
        : "Consulting areas: (none selected)",
      `Automation / AI: ${form.automationNeed}`,
      form.startWhen ? `Start: ${form.startWhen}` : null,
      form.budget ? `Budget: ${form.budget}` : null,
      "",
      "Problem:",
      form.problem,
    ].filter(Boolean);

    setSubmitting(true);
    try {
      const response = await fetch(`${API}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.workEmail,
          country: "+1",
          phone: phoneDigits,
          message: messageLines.join("\n"),
          form_type: "business_consulting_hero",
          source_page: window.location.href,
          captchaToken,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setForm(initialForm);
        setConsultingAreas([]);
        setCaptchaToken("");
        if (window.turnstile && widgetIdRef.current !== null) {
          window.turnstile.reset(widgetIdRef.current);
        }
        router.push("/thank-you");
      } else {
        alert("Submission failed. Please try again or contact us directly.");
      }
    } catch (error) {
      console.error(error);
      alert("Server error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={Style.HeroSection} aria-labelledby="bc-hero-heading">
      <div className="container">
        <div className={Style.HeroGrid}>
          <div className={Style.HeroCopy}>
            <p className={Style.HeroBadge}>Business consulting services</p>
            <h1 id="bc-hero-heading" className={Style.HeroHeadline}>
              Fix what slows you down.{" "}
              <span className={`${Style.HeroHeadlineAccent} text-danger`}>Scale what works.</span>
            </h1>
            <p className={Style.HeroIntro}>
              Hands-on business consulting for construction, manufacturing, retail, healthcare,
              ecommerce, hospitality, technology and AI-first companies. Tell us the problem — we
              diagnose it across operations, revenue, finance, people and processes, then build the
              systems and automation that make the fix stick.
            </p>
            <ul className={Style.HeroBulletList}>
              {heroBullets.map((item) => (
                <li key={item}>
                  <FaCheck className={Style.HeroBulletIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={Style.HeroActions}>
              <a
                href="#case-studies"
                className={Style.HeroOutlineBtn}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("case-studies");
                }}
              >
                View Case Studies
              </a>
              <a
                href="#delivery-process"
                className={Style.HeroOutlineBtn}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("delivery-process");
                }}
              >
                See How We Deliver
              </a>
            </div>
            <p className={Style.HeroContactLead}>Prefer to talk now?</p>
            <p className={Style.HeroContactLine}>
              US{" "}
              <a href="tel:+15168585840" className={Style.HeroContactStrong}>
                +1-516-858-5840
              </a>{" "}
              &nbsp;&nbsp; IN{" "}
              <a href="tel:+919899675039" className={Style.HeroContactStrong}>
                +91-9899675039
              </a>{" "}
              &nbsp;&nbsp;{" "}
              <a href="mailto:info@tech2globe.com" className={Style.HeroContactStrong}>
                info@tech2globe.com
              </a>
            </p>
          </div>

          <div id={CONSULTATION_FORM_ID} className={Style.HeroFormCard}>
            <p className={`${Style.HeroFormKicker} text-danger`}>
              Free consultation · Takes 2 minutes
            </p>
            <h2 className={Style.HeroFormTitle}>Request your free consultation</h2>

            <form className={Style.HeroForm} onSubmit={handleSubmit} noValidate>
              <div className={Style.HeroFormRow}>
                <label className={Style.HeroField}>
                  <span>
                    Full name <span className="text-danger">*</span>
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Jane Smith"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.fullName ? <em className={Style.HeroFieldError}>{errors.fullName}</em> : null}
                </label>
                <label className={Style.HeroField}>
                  <span>
                    Work email <span className="text-danger">*</span>
                  </span>
                  <input
                    type="email"
                    name="workEmail"
                    placeholder="jane@company.com"
                    value={form.workEmail}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.workEmail ? (
                    <em className={Style.HeroFieldError}>{errors.workEmail}</em>
                  ) : null}
                </label>
              </div>

              <div className={Style.HeroFormRow}>
                <label className={Style.HeroField}>
                  <span>Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 555 000 0000"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </label>
                <label className={Style.HeroField}>
                  <span>
                    Company <span className="text-danger">*</span>
                  </span>
                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    value={form.company}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                  {errors.company ? <em className={Style.HeroFieldError}>{errors.company}</em> : null}
                </label>
              </div>

              <div className={Style.HeroFormRow}>
                <label className={Style.HeroField}>
                  <span>Your role</span>
                  <select name="role" value={form.role} onChange={handleChange}>
                    <option value="">Select</option>
                    {roleOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={Style.HeroField}>
                  <span>Company size</span>
                  <select name="companySize" value={form.companySize} onChange={handleChange}>
                    <option value="">Select</option>
                    {sizeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className={Style.HeroField}>
                <span>
                  Industry <span className="text-danger">*</span>
                </span>
                <select name="industry" value={form.industry} onChange={handleChange}>
                  <option value="">Select</option>
                  {industryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.industry ? <em className={Style.HeroFieldError}>{errors.industry}</em> : null}
              </label>

              <fieldset className={Style.HeroFieldset}>
                <legend className={Style.HeroFieldsetLegend}>
                  Where do you need consulting? Select all that apply ·{" "}
                  <span className="text-danger">{consultingAreas.length} selected</span>
                </legend>
                <div className={Style.HeroChipGrid}>
                  {consultingAreaOptions.map((area) => {
                    const selected = consultingAreas.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        className={`${Style.HeroChip} ${selected ? Style.HeroChipActive : ""}`}
                        aria-pressed={selected}
                        onClick={() => toggleArea(area)}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className={Style.HeroFieldset}>
                <legend className={Style.HeroFieldsetLegend}>
                  Do you need automation or AI as part of the solution?
                </legend>
                <div className={Style.HeroToggleRow}>
                  {["Yes", "No", "Not sure"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`${Style.HeroToggleBtn} ${
                        form.automationNeed === opt ? Style.HeroToggleBtnActive : ""
                      }`}
                      aria-pressed={form.automationNeed === opt}
                      onClick={() => setAutomationNeed(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.automationNeed ? (
                  <em className={Style.HeroFieldError}>{errors.automationNeed}</em>
                ) : null}
              </fieldset>

              <label className={Style.HeroField}>
                <span>
                  Describe the problem you want to solve <span className="text-danger">*</span>
                </span>
                <textarea
                  name="problem"
                  rows={4}
                  placeholder="e.g. Our project margins dropped from 14% to 8%..."
                  value={form.problem}
                  onChange={handleChange}
                />
                {errors.problem ? <em className={Style.HeroFieldError}>{errors.problem}</em> : null}
              </label>

              <div className={Style.HeroFormRow}>
                <label className={Style.HeroField}>
                  <span>When do you want to start?</span>
                  <select name="startWhen" value={form.startWhen} onChange={handleChange}>
                    <option value="">Select</option>
                    {startOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={Style.HeroField}>
                  <span>Estimated budget</span>
                  <select name="budget" value={form.budget} onChange={handleChange}>
                    <option value="">Select</option>
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className={Style.HeroCheckbox}>
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                <span>
                  I agree to Tech2Globe contacting me about this request. See our{" "}
                  <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.agree ? <em className={Style.HeroFieldError}>{errors.agree}</em> : null}

              <div ref={turnstileRef} className={Style.HeroTurnstile} />

              <button
                type="submit"
                className={`button-red ${Style.HeroSubmit}`}
                disabled={submitting}
              >
                <span>{submitting ? "Sending…" : "Request My Free Consultation"}</span>
              </button>
              <p className={Style.HeroFormFoot}>No obligation · NDA available on request</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}