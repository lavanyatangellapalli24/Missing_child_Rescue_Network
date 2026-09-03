import db from "../config/db.js";

// Default photo used when database photo is NULL/empty
const DEFAULT_PHOTO = "/default-child.jpg";


/*
=========================================================
GET ALL CHILDREN

GET /api/children
=========================================================
*/

export const getChildren = async (req, res) => {
  try {
    const {
      search = "",
      age = "",
      gender = "",
      location = "",
      status = "",
      sighted = "",
    } = req.query;

    let sql = `
      SELECT
        id,
        case_id,
        name,
        age,
        gender,
        location,
        date_missing,
        status,
        sighted,
        photo,
        created_at
      FROM children
      WHERE 1 = 1
    `;

    const values = [];

    // SEARCH
    if (search.trim() !== "") {
      sql += `
        AND (
          name LIKE ?
          OR case_id LIKE ?
          OR location LIKE ?
        )
      `;

      const searchValue = `%${search.trim()}%`;

      values.push(
        searchValue,
        searchValue,
        searchValue
      );
    }

    // AGE
    if (age !== "") {
      sql += ` AND age = ?`;
      values.push(Number(age));
    }

    // GENDER
    if (gender !== "") {
      sql += ` AND gender = ?`;
      values.push(gender);
    }

    // LOCATION
    if (location.trim() !== "") {
      sql += ` AND location LIKE ?`;
      values.push(`%${location.trim()}%`);
    }

    // STATUS
    if (status !== "") {
      sql += ` AND status = ?`;
      values.push(status);
    }

    // SIGHTED
    if (sighted !== "") {
      sql += ` AND sighted = ?`;
      values.push(
        sighted === "true" ? 1 : 0
      );
    }

    sql += ` ORDER BY id DESC`;

    const [rows] = await db.query(sql, values);

    const children = rows.map((child) => ({
      id: child.case_id,

      name: child.name,

      age: child.age,

      gender: child.gender,

      location: child.location,

      dateMissing: child.date_missing,

      status: child.status,

      sighted: Boolean(child.sighted),

      // Use database photo if available.
      // Otherwise use default photo.
      photo:
        child.photo && child.photo.trim() !== ""
          ? child.photo
          : DEFAULT_PHOTO,
    }));

    res.status(200).json({
      success: true,
      count: children.length,
      data: children,
    });

  } catch (error) {
    console.error(
      "Get children error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch children",
      error: error.message,
    });
  }
};


/*
=========================================================
GET ONE CHILD / CASE

GET /api/children/:caseId
=========================================================
*/

export const getChildById = async (req, res) => {
  try {
    const { caseId } = req.params;

    const sql = `
      SELECT
        id,
        case_id,
        name,
        age,
        gender,
        location,
        date_missing,
        status,
        sighted,
        photo,
        created_at
      FROM children
      WHERE case_id = ?
      LIMIT 1
    `;

    const [rows] = await db.query(
      sql,
      [caseId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found",
      });
    }

    const child = rows[0];

    const result = {
      id: child.case_id,

      name: child.name,

      age: child.age,

      gender: child.gender,

      location: child.location,

      dateMissing: child.date_missing,

      status: child.status,

      sighted: Boolean(child.sighted),

      // Use database photo if available.
      // Otherwise use default photo.
      photo:
        child.photo && child.photo.trim() !== ""
          ? child.photo
          : DEFAULT_PHOTO,

      createdAt: child.created_at,
    };

    res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error(
      "Get child error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch child",
      error: error.message,
    });
  }
};