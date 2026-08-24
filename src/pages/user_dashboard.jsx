import React from "react";
import Navbar from "../components/navbar";

import "../styles/mcrn.css";
import "../styles/user_dashboard.css";

function UserDashboard() {
  return (
    <div className="user-dashboard">

      {/* =====================================================
          COMMON FIXED NAVBAR
      ===================================================== */}
      <Navbar />


      {/* =====================================================
          MAIN
      ===================================================== */}
      <main className="dashboard-main">

        {/* =====================================================
            HERO / WELCOME
        ===================================================== */}
        <section className="dashboard-hero">

          <div className="container dashboard-hero-content">

            <div className="dashboard-hero-text">

              <span className="dashboard-label">
                USER DASHBOARD
              </span>

              <h1>
                Good afternoon,
                <span> Rishitha</span> 👋
              </h1>

              <p>
                Welcome back. Your contribution can help locate missing
                children and bring them safely home.
              </p>

              <div className="hero-buttons">

                <a
                  href="/report-child"
                  className="dashboard-primary-btn"
                >
                  <span>+</span>
                  Report a Missing Child
                </a>

                <a
                  href="/search-children"
                  className="dashboard-outline-btn"
                >
                  <span>⌕</span>
                  Search Missing Children
                </a>

              </div>

            </div>


            {/* HERO HELP CARD */}
            <div className="hero-help-card">

              <div className="hero-help-icon">
                !
              </div>

              <div>

                <span className="hero-small-title">
                  EVERY REPORT MATTERS
                </span>

                <h3>
                  Help us bring children home.
                </h3>

                <p>
                  If you have information about a missing child,
                  report it through the network.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            QUICK ACCESS
        ===================================================== */}
        <section className="dashboard-section">

          <div className="container">

            <div className="section-heading-dashboard">

              <div>

                <span className="dashboard-label">
                  QUICK ACCESS
                </span>

                <h2>
                  What would you like to do?
                </h2>

              </div>

              <p>
                Access the most important services quickly.
              </p>

            </div>


            <div className="action-grid">

              {/* SEARCH */}
              <a
                href="/search-children"
                className="action-card"
              >

                <div className="action-icon">
                  ⌕
                </div>

                <div className="action-card-content">

                  <h3>
                    Search Children
                  </h3>

                  <p>
                    Search active missing child cases by name,
                    age, gender or location.
                  </p>

                  <span className="action-link">
                    Search cases →
                  </span>

                </div>

              </a>


              {/* REPORT */}
              <a
                href="/report-child"
                className="action-card action-card-highlight"
              >

                <div className="action-icon">
                  +
                </div>

                <div className="action-card-content">

                  <h3>
                    Report Missing Child
                  </h3>

                  <p>
                    Submit information about a missing child
                    and create a new report.
                  </p>

                  <span className="action-link">
                    Report now →
                  </span>

                </div>

              </a>


              {/* SIGHTING */}
              <a
                href="/report-sighting"
                className="action-card"
              >

                <div className="action-icon">
                  ◉
                </div>

                <div className="action-card-content">

                  <h3>
                    Report a Sighting
                  </h3>

                  <p>
                    Have you seen a missing child? Submit
                    a possible sighting immediately.
                  </p>

                  <span className="action-link">
                    Report sighting →
                  </span>

                </div>

              </a>


              {/* MY REPORTS */}
              <a
                href="/my-cases"
                className="action-card"
              >

                <div className="action-icon">
                  ▤
                </div>

                <div className="action-card-content">

                  <h3>
                    My Reports
                  </h3>

                  <p>
                    Track the reports you submitted and
                    view their current status.
                  </p>

                  <span className="action-link">
                    View reports →
                  </span>

                </div>

              </a>

            </div>

          </div>

        </section>


        {/* =====================================================
            ACTIVITY STATS
        ===================================================== */}
        <section className="dashboard-section dashboard-section-light">

          <div className="container">

            <div className="section-heading-dashboard">

              <div>

                <span className="dashboard-label">
                  OVERVIEW
                </span>

                <h2>
                  Your Activity
                </h2>

              </div>

              <a
                href="/my-cases"
                className="dashboard-view-link"
              >
                View all reports →
              </a>

            </div>


            <div className="dashboard-stats-grid">

              {/* MY REPORTS */}
              <a
                href="/my-cases"
                className="activity-card"
              >

                <div className="activity-icon">
                  ▤
                </div>

                <div>

                  <span className="activity-number">
                    02
                  </span>

                  <p>
                    My Reports
                  </p>

                </div>

                <span className="activity-arrow">
                  →
                </span>

              </a>


              {/* ACTIVE CASES */}
              <a
                href="/my-cases"
                className="activity-card"
              >

                <div className="activity-icon active">
                  ◉
                </div>

                <div>

                  <span className="activity-number">
                    01
                  </span>

                  <p>
                    Active Cases
                  </p>

                </div>

                <span className="activity-arrow">
                  →
                </span>

              </a>


              {/* RESOLVED CASES */}
              <a
                href="/my-cases"
                className="activity-card"
              >

                <div className="activity-icon success">
                  ✓
                </div>

                <div>

                  <span className="activity-number">
                    01
                  </span>

                  <p>
                    Resolved Cases
                  </p>

                </div>

                <span className="activity-arrow">
                  →
                </span>

              </a>


              {/* NOTIFICATIONS */}
              <a
                href="/notifications"
                className="activity-card"
              >

                <div className="activity-icon notification">
                  ♢
                </div>

                <div>

                  <span className="activity-number">
                    03
                  </span>

                  <p>
                    Notifications
                  </p>

                </div>

                <span className="activity-arrow">
                  →
                </span>

              </a>

            </div>

          </div>

        </section>


        {/* =====================================================
            RECENT CASES + NOTIFICATIONS
        ===================================================== */}
        <section className="dashboard-section">

          <div className="container">

            <div className="dashboard-two-column">


              {/* =================================================
                  RECENT CASES
              ================================================= */}
              <section className="dashboard-panel">

                <div className="panel-top">

                  <div>

                    <span className="dashboard-label">
                      CASE TRACKING
                    </span>

                    <h2>
                      Recent Reports
                    </h2>

                    <p>
                      Track the latest reports submitted by you.
                    </p>

                  </div>

                  <a
                    href="/my-cases"
                    className="panel-view-link"
                  >
                    View all →
                  </a>

                </div>


                <div className="case-list">

                  {/* CASE 1 */}
                  <div className="case-item">

                    <div className="case-number">
                      MC
                      <span>1024</span>
                    </div>

                    <div className="case-info">

                      <h3>
                        Missing Child Report
                      </h3>

                      <p>
                        Submitted on 18 August 2026
                      </p>

                    </div>

                    <span className="case-status pending">
                      Pending
                    </span>

                    <a
                      href="/my-cases/MC1024"
                      className="case-arrow"
                    >
                      →
                    </a>

                  </div>


                  {/* CASE 2 */}
                  <div className="case-item">

                    <div className="case-number">
                      MC
                      <span>1021</span>
                    </div>

                    <div className="case-info">

                      <h3>
                        Missing Child Report
                      </h3>

                      <p>
                        Submitted on 15 August 2026
                      </p>

                    </div>

                    <span className="case-status investigation">
                      Investigation
                    </span>

                    <a
                      href="/my-cases/MC1021"
                      className="case-arrow"
                    >
                      →
                    </a>

                  </div>


                  {/* CASE 3 */}
                  <div className="case-item">

                    <div className="case-number">
                      MC
                      <span>1018</span>
                    </div>

                    <div className="case-info">

                      <h3>
                        Missing Child Report
                      </h3>

                      <p>
                        Submitted on 10 August 2026
                      </p>

                    </div>

                    <span className="case-status resolved">
                      Resolved
                    </span>

                    <a
                      href="/my-cases/MC1018"
                      className="case-arrow"
                    >
                      →
                    </a>

                  </div>

                </div>

              </section>


              {/* =================================================
                  NOTIFICATIONS
              ================================================= */}
              <section className="dashboard-panel notifications-panel">

                <div className="panel-top">

                  <div>

                    <span className="dashboard-label">
                      UPDATES
                    </span>

                    <h2>
                      Notifications
                    </h2>

                  </div>

                  <a
                    href="/notifications"
                    className="panel-view-link"
                  >
                    View all →
                  </a>

                </div>


                <div className="notification-list">

                  {/* NOTIFICATION 1 */}
                  <div className="dashboard-notification unread">

                    <div className="notification-icon">
                      ✓
                    </div>

                    <div>

                      <h4>
                        Report verified
                      </h4>

                      <p>
                        Your report MC1024 has been verified.
                      </p>

                      <span>
                        2 hours ago
                      </span>

                    </div>

                  </div>


                  {/* NOTIFICATION 2 */}
                  <div className="dashboard-notification">

                    <div className="notification-icon">
                      ◉
                    </div>

                    <div>

                      <h4>
                        Investigation started
                      </h4>

                      <p>
                        Case MC1021 is now under investigation.
                      </p>

                      <span>
                        Yesterday
                      </span>

                    </div>

                  </div>


                  {/* NOTIFICATION 3 */}
                  <div className="dashboard-notification">

                    <div className="notification-icon">
                      !
                    </div>

                    <div>

                      <h4>
                        Important update
                      </h4>

                      <p>
                        Please check your submitted case details.
                      </p>

                      <span>
                        2 days ago
                      </span>

                    </div>

                  </div>

                </div>

              </section>

            </div>

          </div>

        </section>


        {/* =====================================================
            SAFETY / HELP BANNER
        ===================================================== */}
        <section className="dashboard-section dashboard-section-light">

          <div className="container">

            <div className="help-banner">

              <div className="help-icon">
                !
              </div>

              <div className="help-content">

                <span>
                  NEED IMMEDIATE HELP?
                </span>

                <h2>
                  If you have information about a missing child,
                  report it as soon as possible.
                </h2>

                <p>
                  Every detail may help investigators locate
                  a missing child.
                </p>

              </div>

              <a
                href="/report-sighting"
                className="dashboard-primary-btn"
              >
                Report Information →
              </a>

            </div>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="user-footer">

        <div className="container">

          <div className="footer-main">

            <div className="footer-brand">

              <div className="footer-brand-mark">
                M
              </div>

              <div className="footer-brand-text">

                <strong>
                  Missing Child
                </strong>

                <span>
                  Rescue Network
                </span>

              </div>

            </div>

            <p>
              Together, we can help bring missing children home.
            </p>

          </div>


          <div className="footer-bottom">

            <span>
              © 2026 Missing Child Rescue Network
            </span>

            <div>

              <a href="/privacy">
                Privacy
              </a>

              <a href="/terms">
                Terms
              </a>

              <a href="/help">
                Help
              </a>

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default UserDashboard;