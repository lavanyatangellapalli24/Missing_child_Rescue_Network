import React from "react";
import "../styles/mcrn.css";
import "../styles/home.css";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ================= SCROLL REVEAL =================
  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      revealItems.forEach((item) => observer.observe(item));

      return () => observer.disconnect();
    } else {
      revealItems.forEach((item) =>
        item.classList.add("is-visible")
      );
    }
  }, []);

  // ================= ACTIVE NAVIGATION =================
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(
        "main section[id]"
      );

      const scrollPosition = window.scrollY + 130;

      let current = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= SMOOTH SCROLL =================
  const handleNavClick = (id) => {
    setMenuOpen(false);

    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="page-ready">

      {/* ================= PAGE TRANSITION ================= */}
      <div
        className="page-transition"
        aria-hidden="true"
      ></div>

      {/* ================= NAVIGATION ================= */}
      <header className="site-header">

        <div className="container nav">

          {/* LOGO */}
          <button
            className="brand"
            onClick={() => handleNavClick("home")}
            aria-label="Missing Child Rescue Network home"
          >
            <span className="brand-mark">♥</span>

            <span className="brand-copy">
              <strong>Missing Child</strong>
              <span>Rescue Network</span>
            </span>
          </button>

          {/* NAVIGATION */}
          <nav
            className={`nav-links ${
              menuOpen ? "mobile-open" : ""
            }`}
            id="mainNav"
            aria-label="Main navigation"
          >

            <button
              className={`nav-link ${
                activeSection === "home" ? "active" : ""
              }`}
              onClick={() => handleNavClick("home")}
            >
              Home
            </button>

            <button
              className={`nav-link ${
                activeSection === "reality" ? "active" : ""
              }`}
              onClick={() => handleNavClick("reality")}
            >
              The Reality
            </button>

            <button
              className={`nav-link ${
                activeSection === "network" ? "active" : ""
              }`}
              onClick={() => handleNavClick("network")}
            >
              The Network
            </button>

            <button
              className={`nav-link ${
                activeSection === "safety" ? "active" : ""
              }`}
              onClick={() => handleNavClick("safety")}
            >
              Safety
            </button>

            <button
              className={`nav-link ${
                activeSection === "about" ? "active" : ""
              }`}
              onClick={() => handleNavClick("about")}
            >
              About
            </button>

          </nav>

          {/* NAV ACTIONS */}
          <div className="nav-actions">

            <button
              className="btn btn-secondary btn-sm"
              onClick={() => handleNavClick("login")}
            >
              Log In
            </button>

            <button
              className="btn btn-primary btn-sm"
              onClick={() => handleNavClick("register")}
            >
              Register
            </button>

            <button
              className="mobile-menu-btn"
              id="menuBtn"
              aria-label="Open navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "×" : "☰"}
            </button>

          </div>

        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main>

        {/* ================= HERO ================= */}
        <section className="hero" id="home">

          <div className="container hero-grid">

            <div className="hero-content">

              <div className="eyebrow">
                A story about time
              </div>

              <h1 className="hero-title">
                Every <span className="accent">8 minutes,</span>
                <br />
                a child goes missing in India.
              </h1>

              <p className="hero-description">
                By the time you finish reading this page, at least
                one more will have disappeared. This isn't a statistic
                to scroll past — it's a gap in coordination that costs
                real children real time. This network exists to close
                that gap.
              </p>

              <div className="hero-actions">

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    handleNavClick("register")
                  }
                >
                  Join the Network — Register
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() =>
                    handleNavClick("login")
                  }
                >
                  Already a Member — Log In
                </button>

              </div>

            </div>

            {/* CLOCK */}
            <div
              className="hero-visual"
              aria-label="A child goes missing every eight minutes"
            >

              <div className="clock-widget">

                <div className="clock-pulse"></div>

                <div className="clock-ring"></div>

                <div className="clock-hand"></div>

                <div className="clock-face">

                  <span className="clock-number">
                    8
                  </span>

                  <span className="clock-unit">
                    Minutes, on average
                  </span>

                </div>

                <div className="clock-caption">

                  <strong>One case begins</strong>{" "}
                  somewhere in India in the time it
                  takes this hand to turn once.

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ================= THE REALITY ================= */}
        <section
          className="section story-section"
          id="reality"
        >

          <div className="container">

            <div className="section-heading reveal">

              <div className="eyebrow">
                The reality, in numbers
              </div>

              <h2>
                This is what the silence looks like.
              </h2>

              <p className="muted">
                None of these numbers are abstract. Each one is
                a child, a family, and a window of time that keeps
                closing while systems catch up.
              </p>

            </div>

            {/* STORY TIMELINE */}
            <div className="story-timeline">

              {/* 1 */}
              <div className="story-block reveal">

                <div className="story-marker">
                  1
                </div>

                <div className="story-copy">

                  <span className="story-stat">
                    98,000+
                  </span>

                  <h3>
                    Cases reported every year
                  </h3>

                  <p>
                    Nearly a hundred thousand children are reported
                    missing across India annually — roughly one child
                    disappearing every eight minutes, every day of
                    the year.
                  </p>

                </div>

              </div>

              {/* 2 */}
              <div className="story-block reveal reveal-delay-1">

                <div className="story-marker">
                  2
                </div>

                <div className="story-copy">

                  <span className="story-stat">
                    65–73%
                  </span>

                  <h3>
                    The current recovery rate
                  </h3>

                  <p>
                    Of every case filed, only around two-thirds to
                    three-quarters are ever resolved. That gap —
                    the remaining <strong>1 in 3 to 1 in 4 cases</strong>
                    — represents tens of thousands of children who
                    stay untraced each year.
                  </p>

                </div>

              </div>

              {/* 3 */}
              <div className="story-block reveal reveal-delay-2">

                <div className="story-marker">
                  3
                </div>

                <div className="story-copy">

                  <span className="story-stat">
                    24–48 hrs
                  </span>

                  <h3>
                    Before a search formally begins
                  </h3>

                  <p>
                    In many cases, active investigation only takes
                    shape after this waiting window has passed. For
                    a missing child, this is not a technicality —
                    it's the head start a trafficker or accident
                    doesn't need.
                  </p>

                </div>

              </div>

              {/* 4 */}
              <div className="story-block reveal reveal-delay-3">

                <div className="story-marker">
                  4
                </div>

                <div className="story-copy">

                  <span className="story-stat">
                    Immeasurable
                  </span>

                  <h3>
                    What a parent carries in that window
                  </h3>

                  <p>
                    Every hour of that delay is spent by a parent
                    making calls no one answers, retracing steps,
                    and waiting for someone — anyone — to move
                    faster than the system allows.
                  </p>

                </div>

              </div>

            </div>

            {/* QUOTE */}
            <div className="quote-block reveal">

              <p>
                "You don't know panic until you've stood at a
                police station being told to wait 24 hours, while
                your child is somewhere out there, alone."
              </p>

              <span>
                — A reality too many parents describe the same way
              </span>

            </div>

          </div>

        </section>

        {/* ================= NETWORK ================= */}
        <section
          className="section"
          id="network"
        >

          <div className="container">

            <div className="section-heading reveal">

              <div className="eyebrow">
                Why this network exists
              </div>

              <h2>
                The gap isn't effort. It's coordination.
              </h2>

              <p className="muted">
                Parents, citizens, police, and NGOs are all trying
                to help — usually without a shared, real-time view
                of the same case. This network gives every verified
                stakeholder one place to act from, from the first
                minute.
              </p>

            </div>

            {/* MODULE CARDS */}
            <div className="module-grid">

              <article className="module-card reveal reveal-delay-1">

                <div className="module-icon">
                  ⌁
                </div>

                <h3>
                  Minutes matter, so we remove delay
                </h3>

                <p>
                  Verified reports reach the right authorities
                  immediately — not after a waiting period.
                </p>

              </article>

              <article className="module-card reveal reveal-delay-2">

                <div className="module-icon">
                  ♧
                </div>

                <h3>
                  One case, every stakeholder
                </h3>

                <p>
                  Police, NGOs, and welfare bodies coordinate on
                  the same verified record instead of fragmented
                  files.
                </p>

              </article>

              <article className="module-card reveal reveal-delay-3">

                <div className="module-icon">
                  ◈
                </div>

                <h3>
                  Every member raises the odds
                </h3>

                <p>
                  More verified eyes and faster escalation is how
                  a 65–73% recovery rate moves closer to 100%.
                </p>

              </article>

            </div>

          </div>

        </section>

        {/* ================= JOIN BAND ================= */}
        <section
          className="section"
          style={{ paddingTop: 0 }}
        >

          <div className="container">

            <div className="join-band reveal">

              <div
                className="eyebrow"
                style={{ color: "#ff8f8f" }}
              >
                Be the reason a case closes sooner
              </div>

              <h2>
                Become part of the network.
              </h2>

              <p>
                Every account added — parent, citizen, officer,
                or organization — is one more person who can act
                in that first critical hour. This is how the
                recovery rate moves.
              </p>

              <div className="hero-actions">

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    handleNavClick("register")
                  }
                >
                  Register Now
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() =>
                    handleNavClick("login")
                  }
                >
                  Log In
                </button>

              </div>

            </div>

          </div>

        </section>

        {/* ================= SAFETY ================= */}
        <section
          className="section"
          id="safety"
        >

          <div className="container">

            <div className="emergency reveal">

              <div className="emergency-content">

                <div className="emergency-label">
                  Emergency support
                </div>

                <h2 className="emergency-number">
                  1098
                </h2>

                <p className="muted">
                  Child Helpline · 24/7 support
                </p>

              </div>

              <a
                className="btn btn-primary"
                href="tel:1098"
              >
                Call Child Helpline
              </a>

            </div>

          </div>

        </section>

        {/* ================= ABOUT ================= */}
        <section
          className="section"
          id="about"
        >

          <div className="container">

            <div className="section-heading reveal">

              <div className="eyebrow">
                About the project
              </div>

              <h2>
                Secure. Reliable. Human-centered.
              </h2>

              <p className="muted">
                The Missing Child Rescue Network demonstrates
                software engineering principles through secure
                authentication, role-based access control,
                centralized records, verification workflows,
                notifications, and stakeholder coordination —
                built around a single goal: closing the time gap
                between a report and a rescue.
              </p>

            </div>

            {/* INFO CARDS */}
            <div className="info-grid">

              <article className="info-card reveal">

                <div className="info-card-icon">
                  ◈
                </div>

                <h3>
                  Security & Privacy
                </h3>

                <p>
                  Role-based access and controlled information
                  sharing help protect sensitive case data.
                </p>

              </article>

              <article className="info-card reveal reveal-delay-1">

                <div className="info-card-icon">
                  ∞
                </div>

                <h3>
                  Scalable Architecture
                </h3>

                <p>
                  A centralized database and modular design
                  support future growth and additional services.
                </p>

              </article>

              <article className="info-card reveal reveal-delay-2">

                <div className="info-card-icon">
                  ♥
                </div>

                <h3>
                  Human Impact
                </h3>

                <p>
                  Technology organized around one measure of
                  success: children found faster.
                </p>

              </article>

            </div>

          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">

        <div className="container">

          <div className="footer-grid">

            {/* FOOTER BRAND */}
            <div>

              <button
                className="brand"
                onClick={() => handleNavClick("home")}
              >

                <span className="brand-mark">
                  ♥
                </span>

                <span className="brand-copy">

                  <strong>
                    Missing Child
                  </strong>

                  <span>
                    Rescue Network
                  </span>

                </span>

              </button>

              <p
                style={{
                  maxWidth: "380px",
                  marginTop: "18px",
                  color: "#aeb5bf",
                  fontSize: ".82rem",
                }}
              >
                A project concept for secure, coordinated
                reporting and rescue of missing children.
              </p>

            </div>

            {/* PLATFORM */}
            <div>

              <h4>
                Platform
              </h4>

              <div className="footer-links">

                <button
                  onClick={() =>
                    handleNavClick("reality")
                  }
                >
                  The Reality
                </button>

                <button
                  onClick={() =>
                    handleNavClick("network")
                  }
                >
                  The Network
                </button>

                <button
                  onClick={() =>
                    handleNavClick("register")
                  }
                >
                  Register
                </button>

                <button
                  onClick={() =>
                    handleNavClick("login")
                  }
                >
                  Log In
                </button>

              </div>

            </div>

            {/* SAFETY */}
            <div>

              <h4>
                Safety
              </h4>

              <div className="footer-links">

                <button
                  onClick={() =>
                    handleNavClick("safety")
                  }
                >
                  Emergency Support
                </button>

                <button
                  onClick={() =>
                    handleNavClick("about")
                  }
                >
                  Privacy
                </button>

                <button
                  onClick={() =>
                    handleNavClick("about")
                  }
                >
                  Security
                </button>

              </div>

            </div>

            {/* PROJECT */}
            <div>

              <h4>
                Project
              </h4>

              <div className="footer-links">

                <button
                  onClick={() =>
                    handleNavClick("about")
                  }
                >
                  About
                </button>

                <button
                  onClick={() =>
                    handleNavClick("home")
                  }
                >
                  Back to top
                </button>

              </div>

            </div>

          </div>

          <div className="footer-bottom">

            <span>
              © 2026 Missing Child Rescue Network
            </span>

            <span>
              Every 8 minutes matters.
            </span>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;