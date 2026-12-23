"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import ProcessFlow, { understandArt, chooseArt, setupArt, supportArt } from "@/components/ProcessFlow";

const platforms = [
  ["Parwaaz LMS", "Your own courses, brand and processes", "A learning management system we build and shape around your organisation"],
  ["Coursera for Business", "Building job skills at scale", "Courses and certificates from leading universities and companies"],
  ["Gnowbe", "Busy and mobile teams", "Short lessons your people can finish on their phones"],
  ["Educative", "Developers and IT teams", "Interactive coding courses your people practise in the browser"],
];

const steps = [
  { name: "Understand", text: "Who needs to learn what, and why.", art: understandArt },
  { name: "Choose", text: "The platform that fits your goals and budget.", art: chooseArt },
  { name: "Set up", text: "Your branding, users and courses.", art: setupArt },
  { name: "Launch and support", text: "We help your people start, then track progress with you.", art: supportArt },
];

const questions = [
  ["What is an LMS?", "A learning management system (LMS) is where you deliver courses and track who has completed them."],
  ["Can we use our own training material?", "Yes. We can also turn it into digital courses first."],
  ["Which LMS is right for our organisation?", "It depends on whose content you need and how your people learn. We'll help you decide."],
];

function Cta() {
  return (
    <Link href="/contact" className="lms-button">
      Talk to us about your LMS
    </Link>
  );
}

export default function LmsPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <main className="lms-page">
        <section className="lms-hero">
          <Navbar
            mobileNavOpen={mobileNavOpen}
            setMobileNavOpen={setMobileNavOpen}
            mobileServicesOpen={mobileServicesOpen}
            setMobileServicesOpen={setMobileServicesOpen}
            setSearchOpen={setSearchOpen}
            activeLink="Services"
          />
          <div className="lms-hero-content">
            <p className="lms-hero-eyebrow">LMS solutions in Pakistan</p>
            <h1>An LMS that gives your workforce lift</h1>
            <p className="lms-hero-sub">
              Train your teams, track their progress and see which skills are moving. Parwaaz builds its own
              learning management system and deploys Coursera, Gnowbe and Educative, so the platform is chosen
              around your people.
            </p>
            <Cta />
          </div>
        </section>

        <section className="lms-section">
          <h2>Led by the partner behind the platforms</h2>
          <p>
            Parwaaz is Pakistan&apos;s exclusive B2B partner for Coursera, Gnowbe and Educative, and runs a
            WEF-aligned Skills Gap Accelerator. We bring global learning to your organisation and stay accountable
            for making it work here.
          </p>
        </section>

        <section className="lms-section">
          <div className="lms-card">
            <h2>Choose your learning platform</h2>
            <table>
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Best for</th>
                  <th>What you get</th>
                </tr>
              </thead>
              <tbody>
                {platforms.map(([name, best, get]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td data-label="Best for">{best}</td>
                    <td data-label="What you get">{get}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lms-section">
          <h2>Connected to the systems you run</h2>
          <p>
            We set up Coursera with single sign-on and connect it to SAP SuccessFactors, Workday, Oracle HCM or your
            own LMS.
          </p>
        </section>

        <ProcessFlow title="From first question to" accent="take-off" steps={steps} cta="Talk to us about your LMS" />

        <section className="lms-section">
          <h2>Common questions</h2>
          {questions.map(([question, answer]) => (
            <div key={question} className="lms-question">
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>

        <section className="lms-section">
          <div className="lms-closing">
            <h2>Your people are ready to climb</h2>
            <p>Tell us who you need to train. We&apos;ll show you the platform to do it on.</p>
            <Cta />
          </div>
        </section>
      </main>

      <Footer />
      <SearchModal open={searchOpen} setOpen={setSearchOpen} />

      <style jsx global>{`
        .lms-page { width: 100%; background: #fff; font-family: var(--font-poppins), sans-serif; }
        .lms-hero { background: #000572; padding: 24px 0 88px; }
        .lms-hero-content { max-width: 860px; margin: 0 auto; padding: 60px 24px 0; text-align: center; }
        .lms-page .lms-hero-eyebrow { margin: 0 0 14px; color: #fff; font-size: 14px; font-weight: 600; }
        .lms-page h1 { margin: 0; color: #00ff66; font-size: clamp(32px, 4.8vw, 60px); font-weight: 200; line-height: 1.12; }
        .lms-page .lms-hero-sub { max-width: 700px; margin: 28px auto 32px; color: rgba(255,255,255,0.88); font-size: 15px; line-height: 1.7; }
        .lms-button { display: inline-block; padding: 14px 28px; border-radius: 999px; background: #00ff66; color: #000572; font-size: 14px; font-weight: 600; }
        .lms-section { max-width: 1280px; margin: 0 auto; padding: 40px 64px; }
        .lms-page h2 { margin: 0 0 18px; color: #000572; font-size: 26px; font-weight: 700; line-height: 1.25; }
        .lms-page h3 { margin: 0 0 6px; color: #0a0a0a; font-size: 16px; font-weight: 700; }
        .lms-section p, .lms-section li, .lms-page td { color: rgba(0,0,0,0.76); font-size: 14px; line-height: 1.8; }
        .lms-section p { margin: 0; max-width: 900px; }
        .lms-section ol { margin: 0; padding-left: 20px; list-style: decimal; }
        .lms-section li { margin-bottom: 10px; }
        .lms-question { margin-bottom: 22px; }
        .lms-card { background: #eaf7ee; border-radius: 18px; padding: 44px 48px; }
        .lms-page table { width: 100%; border-collapse: collapse; text-align: left; }
        .lms-page th, .lms-page td { padding: 14px 16px 14px 0; border-bottom: 1px solid rgba(0,5,114,0.15); vertical-align: top; }
        .lms-page th { color: #000572; font-size: 14px; }
        .lms-closing { background: #000572; border-radius: 14px; padding: 48px 24px; text-align: center; }
        .lms-page .lms-closing h2 { color: #fff; }
        .lms-page .lms-closing p { margin: 0 auto 24px; color: rgba(255,255,255,0.88); }

        html.dark .lms-page { background: transparent; }
        html.dark .lms-page h1 { color: #00ff66 !important; }
        html.dark .lms-card { background: rgba(255,255,255,0.06); }
        html.dark .lms-page th, html.dark .lms-page td { color: rgba(255,255,255,0.86); border-color: rgba(255,255,255,0.18); }

        @media (max-width: 768px) {
          .lms-section { padding: 28px 20px; }
          .lms-card { padding: 28px 20px; }
          .lms-page thead { display: none; }
          .lms-page table, .lms-page tbody, .lms-page tr, .lms-page th, .lms-page td { display: block; }
          .lms-page tr { padding: 14px 0; border-bottom: 1px solid rgba(0,5,114,0.15); }
          .lms-page th, .lms-page td { padding: 2px 0; border: 0; }
          .lms-page td::before { content: attr(data-label) ": "; font-weight: 600; }
        }
      `}</style>
    </>
  );
}
