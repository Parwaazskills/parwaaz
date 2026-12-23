"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import ProcessFlow, { unpackArt, reshapeArt, buildArt, phoneArt } from "@/components/ProcessFlow";

const services = [
  ["Digitization", "Your material", "Manuals, slides and sessions rebuilt as interactive courses, not files to scroll through"],
  ["Digitalization", "Your way of training", "Enrolment, delivery, testing and reporting in one online flow"],
];

const steps = [
  { name: "Unpack", text: "We find what your people most need to learn.", art: unpackArt },
  { name: "Reshape", text: "Long documents become short lessons with practice and quizzes.", art: reshapeArt },
  { name: "Build", text: "You review each course before anyone else sees it.", art: buildArt },
  { name: "Launch", text: "On the Parwaaz LMS or yours, with progress you can track.", art: phoneArt },
];

const questions = [
  ["Is digitization just scanning documents?", "No. A scanned manual is still a manual. We redesign it so people can learn from it."],
  ["What is digitalization, then?", "It moves the whole training process online, from sign-up to results."],
  ["Our material is messy or out of date. Can we still start?", "Yes. Bring what you have, and we'll sort out what to keep, update or drop."],
];

function Cta() {
  return (
    <Link href="/contact" className="lms-button">
      Digitize my training
    </Link>
  );
}

export default function DigitalLearningPage() {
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
            <p className="lms-hero-eyebrow">Content digitization and digitalization in Pakistan</p>
            <h1>Your best training is stuck in a binder. Let it fly.</h1>
            <p className="lms-hero-sub">
              The know-how that runs your organisation lives in slide decks, manuals and a few experts&apos; heads. We
              turn it into courses your people can take anywhere, as often as they need.
            </p>
            <Cta />
          </div>
        </section>

        <section className="lms-section">
          <h2>Teach it once. Reach everyone.</h2>
          <p>
            A classroom session ends when the room empties. A digital course keeps working: for the new joiner on
            Monday, the branch in another city and the team that needs a refresher.
          </p>
        </section>

        <section className="lms-section">
          <div className="lms-card">
            <h2>Two moves, one take-off</h2>
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>What changes</th>
                  <th>What you get</th>
                </tr>
              </thead>
              <tbody>
                {services.map(([name, changes, get]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td data-label="What changes">{changes}</td>
                    <td data-label="What you get">{get}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <ProcessFlow title="From shelf to" accent="screen" steps={steps} cta="Digitize my training" />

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
            <h2>Don&apos;t let good knowledge gather dust</h2>
            <p>Send us one manual or slide deck. We&apos;ll show you what it could become.</p>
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
