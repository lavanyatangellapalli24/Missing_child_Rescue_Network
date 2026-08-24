import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import "../styles/search_children.css";

/* =========================================================
   SAMPLE CHILD DATA

   Replace this later with your API/backend data.
========================================================= */

const childrenData = [
  {
    id: "MC1024",
    name: "Aarav Kumar",
    age: 8,
    gender: "Male",
    location: "Hyderabad, Telangana",
    dateMissing: "18 August 2026",
    status: "Missing",
    sighted: false,
    reportedThisWeek: true,
  },

  {
    id: "MC1021",
    name: "Ananya Sharma",
    age: 11,
    gender: "Female",
    location: "Vijayawada, Andhra Pradesh",
    dateMissing: "15 August 2026",
    status: "Missing",
    sighted: true,
    reportedThisWeek: true,
  },

  {
    id: "MC1018",
    name: "Rahul Reddy",
    age: 7,
    gender: "Male",
    location: "Warangal, Telangana",
    dateMissing: "10 August 2026",
    status: "Reunited",
    sighted: false,
    reportedThisWeek: false,
  },

  {
    id: "MC1015",
    name: "Diya Patel",
    age: 10,
    gender: "Female",
    location: "Bengaluru, Karnataka",
    dateMissing: "8 August 2026",
    status: "Missing",
    sighted: true,
    reportedThisWeek: true,
  },

  {
    id: "MC1012",
    name: "Vihaan Singh",
    age: 6,
    gender: "Male",
    location: "Chennai, Tamil Nadu",
    dateMissing: "5 August 2026",
    status: "Missing",
    sighted: false,
    reportedThisWeek: false,
  },

  {
    id: "MC1009",
    name: "Meera Das",
    age: 9,
    gender: "Female",
    location: "Kolkata, West Bengal",
    dateMissing: "2 August 2026",
    status: "Reunited",
    sighted: false,
    reportedThisWeek: false,
  },

  {
    id: "MC1007",
    name: "Arjun Rao",
    age: 12,
    gender: "Male",
    location: "Visakhapatnam, Andhra Pradesh",
    dateMissing: "20 August 2026",
    status: "Missing",
    sighted: false,
    reportedThisWeek: true,
  },

  {
    id: "MC1004",
    name: "Ishita Roy",
    age: 5,
    gender: "Female",
    location: "Kochi, Kerala",
    dateMissing: "19 August 2026",
    status: "Missing",
    sighted: true,
    reportedThisWeek: true,
  },
];


/* =========================================================
   QUICK SEARCH TABS
========================================================= */

const searchTabs = [
  "All Cases",
  "Missing",
  "Recently Sighted",
  "Reunited",
  "Reported This Week",
];


/* =========================================================
   MAIN COMPONENT
========================================================= */

function SearchChildren() {
  const [searchTerm, setSearchTerm] = useState("");

  const [activeTab, setActiveTab] =
    useState("All Cases");

  const [filters, setFilters] = useState({
    age: "",
    gender: "",
    location: "",
    status: "",
  });


  /* =======================================================
     UPDATE FILTER
  ======================================================= */

  const updateFilter = (name, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  };


  /* =======================================================
     CLEAR ALL FILTERS
  ======================================================= */

  const clearFilters = () => {
    setSearchTerm("");

    setActiveTab("All Cases");

    setFilters({
      age: "",
      gender: "",
      location: "",
      status: "",
    });
  };


  /* =======================================================
     HANDLE QUICK TAB
  ======================================================= */

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };


  /* =======================================================
     FILTER CHILDREN
  ======================================================= */

  const filteredChildren = useMemo(() => {
    return childrenData.filter((child) => {

      const search =
        searchTerm.trim().toLowerCase();

      const matchesSearch =
        search === "" ||
        child.name
          .toLowerCase()
          .includes(search) ||
        child.id
          .toLowerCase()
          .includes(search) ||
        child.location
          .toLowerCase()
          .includes(search);


      const matchesAge =
        filters.age === "" ||
        child.age === Number(filters.age);


      const matchesGender =
        filters.gender === "" ||
        child.gender === filters.gender;


      const matchesLocation =
        filters.location === "" ||
        child.location
          .toLowerCase()
          .includes(
            filters.location.toLowerCase()
          );


      const matchesStatus =
        filters.status === "" ||
        child.status === filters.status;


      let matchesTab = true;


      if (activeTab === "Missing") {
        matchesTab =
          child.status === "Missing";
      }


      if (activeTab === "Recently Sighted") {
        matchesTab =
          child.sighted === true;
      }


      if (activeTab === "Reunited") {
        matchesTab =
          child.status === "Reunited";
      }


      if (activeTab === "Reported This Week") {
        matchesTab =
          child.reportedThisWeek === true;
      }


      return (
        matchesSearch &&
        matchesAge &&
        matchesGender &&
        matchesLocation &&
        matchesStatus &&
        matchesTab
      );
    });
  }, [
    searchTerm,
    activeTab,
    filters,
  ]);


  /* =======================================================
     JSX
  ======================================================= */

  return (
    <div className="search-page">

      {/* =================================================
          COMMON NAVBAR
      ================================================= */}

      <Navbar />


      {/* =================================================
          SEARCH HERO
          ONLY THIS SECTION HAS BEEN MODIFIED
      ================================================= */}

      <section className="search-hero">

        <div className="search-hero-content">

          <span className="search-eyebrow">
            SEARCH CASES
          </span>


          <h1>
            Find the Child{" "}
            <span>You're Looking For</span>
          </h1>


          <p>
            Search reported missing-child cases
            by name, case ID, age, gender or location.
          </p>


          {/* =========================================
              MAIN SEARCH BAR
          ========================================== */}

          <div className="hero-search-box">

            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value
                )
              }
              placeholder="Enter child's name, case ID, city or location..."
              aria-label="Search missing children"
            />


            <button
              type="button"
              onClick={() => {
                document
                  .getElementById(
                    "search-results"
                  )
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            >
              Search Cases
            </button>

          </div>


          {/* =========================================
              QUICK SEARCH TABS
          ========================================== */}

          <div className="search-tabs">

            {searchTabs.map((tab) => (

              <button
                key={tab}
                type="button"
                className={
                  activeTab === tab
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleTabChange(tab)
                }
              >
                {tab}
              </button>

            ))}

          </div>

        </div>

      </section>


      {/* =================================================
          SEARCH CONTENT
          UNCHANGED
      ================================================= */}

      <main
        className="search-main"
        id="search-results"
      >

        <div className="search-container">

          <div className="search-layout">


            {/* =================================================
                LEFT FILTER SIDEBAR
            ================================================= */}

            <aside className="filter-sidebar">

              <div className="filter-sidebar-header">

                <div>

                  <span>
                    REFINE SEARCH
                  </span>

                  <h2>
                    Filters
                  </h2>

                </div>


                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear All
                </button>

              </div>


              {/* AGE */}

              <div className="filter-item">

                <label htmlFor="age">
                  Age
                </label>

                <select
                  id="age"
                  value={filters.age}
                  onChange={(event) =>
                    updateFilter(
                      "age",
                      event.target.value
                    )
                  }
                >

                  <option value="">
                    All Ages
                  </option>

                  {Array.from(
                    { length: 18 },
                    (_, index) => {

                      const age = index + 1;

                      return (
                        <option
                          key={age}
                          value={age}
                        >
                          {age} years
                        </option>
                      );
                    }
                  )}

                </select>

              </div>


              {/* GENDER */}

              <div className="filter-item">

                <label htmlFor="gender">
                  Gender
                </label>

                <select
                  id="gender"
                  value={filters.gender}
                  onChange={(event) =>
                    updateFilter(
                      "gender",
                      event.target.value
                    )
                  }
                >

                  <option value="">
                    All Genders
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>

                </select>

              </div>


              {/* LOCATION */}

              <div className="filter-item">

                <label htmlFor="location">
                  Location
                </label>

                <input
                  id="location"
                  type="text"
                  value={filters.location}
                  onChange={(event) =>
                    updateFilter(
                      "location",
                      event.target.value
                    )
                  }
                  placeholder="City or state"
                />

              </div>


              {/* STATUS */}

              <div className="filter-item">

                <label htmlFor="status">
                  Case Status
                </label>

                <select
                  id="status"
                  value={filters.status}
                  onChange={(event) =>
                    updateFilter(
                      "status",
                      event.target.value
                    )
                  }
                >

                  <option value="">
                    All Status
                  </option>

                  <option value="Missing">
                    Missing
                  </option>

                  <option value="Reunited">
                    Reunited
                  </option>

                </select>

              </div>


              {/* APPLY FILTER */}

              <button
                type="button"
                className="apply-filter-btn"
                onClick={() => {
                  document
                    .getElementById(
                      "search-results"
                    )
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
              >
                Apply Filters
              </button>


              {/* ACTIVE FILTER SUMMARY */}

              {(filters.age ||
                filters.gender ||
                filters.location ||
                filters.status) && (

                <div className="active-filter-box">

                  <span>
                    ACTIVE FILTERS
                  </span>

                  {filters.age && (
                    <small>
                      Age: {filters.age}
                    </small>
                  )}

                  {filters.gender && (
                    <small>
                      Gender: {filters.gender}
                    </small>
                  )}

                  {filters.location && (
                    <small>
                      Location: {filters.location}
                    </small>
                  )}

                  {filters.status && (
                    <small>
                      Status: {filters.status}
                    </small>
                  )}

                </div>

              )}

            </aside>


            {/* =================================================
                RIGHT RESULTS SECTION
            ================================================= */}

            <section className="results-section">

              <div className="results-header">

                <div>

                  <span>
                    SEARCH RESULTS
                  </span>

                  <h2>

                    {filteredChildren.length}{" "}

                    {filteredChildren.length === 1
                      ? "Case"
                      : "Cases"}{" "}

                    Found

                  </h2>

                </div>


                <div className="results-view">

                  <span>
                    Showing
                  </span>

                  <strong>
                    {activeTab}
                  </strong>

                </div>

              </div>


              {/* =================================================
                  CHILDREN RESULTS
              ================================================= */}

              {filteredChildren.length > 0 ? (

                <div className="children-grid">

                  {filteredChildren.map(
                    (child) => (

                      <article
                        className="child-card"
                        key={child.id}
                      >

                        <div className="child-card-top">

                          <div className="child-avatar">

                            {child.name
                              .charAt(0)
                              .toUpperCase()}

                          </div>


                          <span
                            className={`status-badge ${
                              child.status ===
                              "Missing"
                                ? "missing"
                                : "reunited"
                            }`}
                          >
                            {child.status}
                          </span>

                        </div>


                        <div className="child-card-body">

                          <span className="case-id">
                            CASE ID · {child.id}
                          </span>


                          <h3>
                            {child.name}
                          </h3>


                          <div className="child-info">

                            <div>

                              <small>
                                Age
                              </small>

                              <strong>
                                {child.age} years
                              </strong>

                            </div>


                            <div>

                              <small>
                                Gender
                              </small>

                              <strong>
                                {child.gender}
                              </strong>

                            </div>

                          </div>


                          <div className="child-location">

                            <span className="location-dot">
                              ●
                            </span>

                            <div>

                              <small>
                                Last known location
                              </small>

                              <strong>
                                {child.location}
                              </strong>

                            </div>

                          </div>


                          <div className="card-footer">

                            <small>
                              Reported{" "}
                              {child.dateMissing}
                            </small>


                            <Link
                              to={`/child/${child.id}`}
                            >
                              View Case →
                            </Link>

                          </div>

                        </div>

                      </article>

                    )
                  )}

                </div>

              ) : (

                <div className="no-results">

                  <div className="no-results-icon">
                    🔍
                  </div>

                  <h3>
                    No matching cases found
                  </h3>

                  <p>
                    Try changing your search
                    or filters to find more
                    cases.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                  >
                    Clear Search
                  </button>

                </div>

              )}

            </section>

          </div>

        </div>

      </main>


      {/* =================================================
          HELP / REPORT SIGHTING
          UNCHANGED
      ================================================= */}

      <section className="search-help">

        <div className="search-container">

          <div className="search-help-box">

            <div>

              <span>
                HAVE YOU SEEN A CHILD?
              </span>

              <h2>
                Your information could help
                bring them home.
              </h2>

              <p>
                If you have information about
                a missing child, please report
                it immediately.
              </p>

            </div>


            <Link to="/report-sighting">
              Report a Sighting →
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}


export default SearchChildren;