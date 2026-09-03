import db from "../config/db.js";


/*
=========================================================
GET DASHBOARD DATA

GET /api/dashboard
=========================================================
*/

export const getDashboardData = async (req, res) => {
  try {

    /*
    =====================================================
    TOTAL REPORTS / CASES
    =====================================================
    */

    const [totalRows] = await db.query(`
      SELECT COUNT(*) AS total
      FROM children
    `);


    /*
    =====================================================
    ACTIVE CASES

    status = Missing
    =====================================================
    */

    const [activeRows] = await db.query(`
      SELECT COUNT(*) AS total
      FROM children
      WHERE status = 'Missing'
    `);


    /*
    =====================================================
    RESOLVED CASES

    status = Reunited
    =====================================================
    */

    const [resolvedRows] = await db.query(`
      SELECT COUNT(*) AS total
      FROM children
      WHERE status = 'Reunited'
    `);


    /*
    =====================================================
    RECENT CASES

    Get latest 3 cases
    =====================================================
    */

    const [recentRows] = await db.query(`
      SELECT
        case_id,
        name,
        date_missing,
        status,
        created_at
      FROM children
      ORDER BY created_at DESC
      LIMIT 3
    `);


    /*
    =====================================================
    FORMAT RECENT CASES
    =====================================================
    */

    const recentCases = recentRows.map((child) => ({
      caseId: child.case_id,
      name: child.name,
      dateMissing: child.date_missing,
      status: child.status,
      createdAt: child.created_at,
    }));


    /*
    =====================================================
    RESPONSE
    =====================================================
    */

    res.status(200).json({
      success: true,

      data: {
        myReports: Number(totalRows[0].total),

        activeCases: Number(
          activeRows[0].total
        ),

        resolvedCases: Number(
          resolvedRows[0].total
        ),

        recentCases,
      },
    });

  } catch (error) {

    console.error(
      "Dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to load dashboard data",
      error: error.message,
    });

  }
};