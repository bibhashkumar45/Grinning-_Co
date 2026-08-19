"use client";

import { useState } from "react";

const editions = [
  {
    name: "The Weekend",
    price: "$34",
    detail: "48 pages · 1 to 3 days away",
    color: "sunset",
    description: "For the two-hour train ride that turns into a story you tell for years.",
  },
  {
    name: "The Long Way",
    price: "$48",
    detail: "96 pages · 1 to 3 weeks away",
    color: "lagoon",
    description: "A generous field guide for going beautifully, gloriously off-route.",
  },
  {
    name: "The Keepsake",
    price: "$64",
    detail: "144 pages · linen bound",
    color: "clay",
    description: "The one you leave on the coffee table, open to the best page.",
  },
];

function Mark() {
  return <span className="brand-mark" aria-hidden="true">✳</span>;
}

export default function Home() {
  const [selectedEdition, setSelectedEdition] = useState(1);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <main>
      <nav className="site-nav">
        <a className="logo" href="#top"><Mark />map / slow</a>
        <div className="nav-links"><a href="#why">Why slow?</a><a href="#editions">Editions</a><a href="#story">Our story</a></div>
        <a className="nav-cta" href="#editions">Find your map <span>↗</span></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A different kind of direction</p>
          <h1>Take the<br /><em>scenic</em> route.</h1>
          <p className="hero-intro">A beautiful paper atlas for people who would rather get a little lost than miss the point.</p>
          <div className="hero-actions"><a className="button button-dark" href="#editions">Choose your edition <span>→</span></a><a className="text-link" href="#why">See how it works <span>↓</span></a></div>
          <div className="hero-note"><span className="note-line" /> Made for curious feet<br /><strong>Printed in small batches</strong></div>
        </div>
        <div className="hero-art" aria-label="A paper map and travel journal on a sunny table" role="img">
          <div className="sun-disc" /><div className="route route-one" /><div className="route route-two" />
          <div className="map-label label-a">NORTH<br /><small>COAST</small></div><div className="map-label label-b">the<br /><strong>long way</strong></div>
          <div className="journal"><div className="journal-stamp">MS</div><p>go<br />somewhere<br /><em>unplanned</em></p><span>vol. 01</span></div>
          <div className="art-caption">A map is not<br />a set of instructions.</div>
        </div>
      </section>

      <section className="marquee" aria-label="Product promise"><div>LESS ROUTE · MORE RITUAL · LESS ROUTE · MORE RITUAL · </div></section>

      <section className="why section-grid" id="why">
        <div className="section-kicker">01 / The idea</div><div className="why-intro"><h2>For when the<br /><span>algorithm</span> gets boring.</h2><p className="large-copy">The world is full of starred places and five-star reviews. We made something for the moments between them.</p></div>
        <div className="why-cards">
          <article className="why-card why-card-yellow"><span className="card-number">01</span><div className="compass">✣</div><div className="card-copy"><h3>Leave room<br />for surprise</h3><p>Blank space is a feature. Fill it with the café you found by accident.</p></div></article>
          <article className="why-card why-card-blue"><span className="card-number">02</span><div className="waves">〰</div><div className="card-copy"><h3>Feel the<br />miles</h3><p>Printed trails, soft covers, a pocket for the tiny things worth keeping.</p></div></article>
          <article className="why-card why-card-coral"><span className="card-number">03</span><div className="star">✳</div><div className="card-copy"><h3>Remember<br />the in-between</h3><p>Because the best part of a trip is rarely the destination.</p></div></article>
        </div>
      </section>

      <section className="editions section-grid" id="editions"><div className="section-kicker">02 / Pick a pace</div><div className="edition-heading"><h2>Which way<br /><span>feels right?</span></h2><p>Every Slow Map comes with a fold-out route, a pencil, and permission to wander.</p></div><div className="edition-list">{editions.map((edition, index) => <button className={`edition ${edition.color} ${selectedEdition === index ? "selected" : ""}`} key={edition.name} onClick={() => setSelectedEdition(index)}><span className="edition-radio">{selectedEdition === index ? "✓" : ""}</span><span><strong>{edition.name}</strong><small>{edition.detail}</small></span><b>{edition.price}</b></button>)}<div className="edition-detail"><p>{editions[selectedEdition].description}</p><a className="button button-dark" href="#order">Add to basket <span>→</span></a></div></div></section>

      <section className="story" id="story"><div className="story-image"><div className="photo-card"><div className="photo-sky" /><div className="photo-hill" /><div className="photo-person" /></div><span>Somewhere near<br />the western edge</span></div><div className="story-copy"><div className="section-kicker">03 / The slow map club</div><h2>Good trips<br />start <em>before</em><br />you leave.</h2><p>We believe planning can be part of the adventure. A ritual. A little promise to yourself that you will look up from the blue dot and look around instead.</p><p className="signature">Made for detours,<br /><strong>Slow Map Studio</strong></p></div></section>

      <section className="order" id="order"><p className="eyebrow"><span /> Join the slow route</p><h2>Get a little<br /><em>lost</em> with us.</h2><p>One thoughtful email a month. New routes, field notes, and places worth taking the long way to.</p>{submitted ? <div className="success-message">You&apos;re on the list. Pack light. ✳</div> : <form onSubmit={handleSubmit}><label htmlFor="email" className="sr-only">Your email address</label><input id="email" type="email" required placeholder="your@email.com" value={email} onChange={(event) => setEmail(event.target.value)} /><button type="submit">I&apos;m in <span>→</span></button></form>}<div className="order-doodle">↝</div></section>

      <footer><a className="logo" href="#top"><Mark />map / slow</a><span>© 2025 Slow Map Studio</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
