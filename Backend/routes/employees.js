const express = require("express");

const router = express.Router();

const db = require("../db");



// ======================================
// GET ALL EMPLOYEES
// ======================================

router.get("/", (req, res) => {

  const sql =
    "SELECT * FROM employees";

  db.query(
    sql,
    (err, result) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);

      }

      res.json(result);

    }
  );

});



// ======================================
// MARK AS PAID
// ======================================

router.put(
  "/pay/:id",

  (req, res) => {

    const id =
      req.params.id;

    console.log(
      "PAY ROUTE HIT:",
      id
    );

    const sql =

      "UPDATE employees SET salary_paid = 1 WHERE id = ?";

    db.query(

      sql,

      [id],

      (err, result) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json(err);

        }

        res.json({
          success: true,
          message:
            "Salary marked as paid"
        });

      }

    );

  }
);



// ======================================
// MARK AS PENDING
// ======================================

router.put(
  "/pending/:id",

  (req, res) => {

    const id =
      req.params.id;

    console.log(
      "PENDING ROUTE HIT:",
      id
    );

    const sql =

      "UPDATE employees SET salary_paid = 0 WHERE id = ?";

    db.query(

      sql,

      [id],

      (err, result) => {

        if (err) {

          console.log(err);

          return res
            .status(500)
            .json(err);

        }

        res.json({
          success: true,
          message:
            "Salary marked as pending"
        });

      }

    );

  }
);



// ======================================
// GET SINGLE EMPLOYEE
// ======================================

router.get("/:id", (req, res) => {

  const id =
    req.params.id;

  const sql =
    "SELECT * FROM employees WHERE id = ?";

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);

      }

      res.json(result[0]);

    }
  );

});



// ======================================
// ADD EMPLOYEE
// ======================================

router.post("/", (req, res) => {

  const {

    employee_id,

    name,

    department,

    position,

    basic_salary,

    da,

    hra,

    gsli,

    increment_amt,

    deduction,

    house_loan,

    gpf_deduction,

    other_insurance,

    medical_insurance,

    attendance,

    final_salary,

    salary_paid

  } = req.body;

  const sql =

    `INSERT INTO employees (

      employee_id,

      name,

      department,

      position,

      basic_salary,

      da,

      hra,

      gsli,

      increment_amt,

      deduction,

      house_loan,

      gpf_deduction,

      other_insurance,

      medical_insurance,

      attendance,

      final_salary,

      salary_paid

    )

    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(

    sql,

    [

      employee_id,

      name,

      department,

      position,

      basic_salary,

      da,

      hra,

      gsli,

      increment_amt,

      deduction,

      house_loan,

      gpf_deduction,

      other_insurance,

      medical_insurance,

      attendance,

      final_salary,

      salary_paid

    ],

    (err, result) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);

      }

      res.json({
        success: true,
        message:
          "Employee added successfully"
      });

    }

  );

});



// ======================================
// UPDATE EMPLOYEE
// ======================================

router.put("/:id", (req, res) => {

  const id =
    req.params.id;

  const {

    employee_id,

    name,

    department,

    position,

    basic_salary,

    da,

    hra,

    gsli,

    increment_amt,

    deduction,

    house_loan,

    gpf_deduction,

    other_insurance,

    medical_insurance,

    attendance,

    final_salary,

    salary_paid

  } = req.body;

  const sql =

    `UPDATE employees SET

      employee_id = ?,

      name = ?,

      department = ?,

      position = ?,

      basic_salary = ?,

      da = ?,

      hra = ?,

      gsli = ?,

      increment_amt = ?,

      deduction = ?,

      house_loan = ?,

      gpf_deduction = ?,

      other_insurance = ?,

      medical_insurance = ?,

      attendance = ?,

      final_salary = ?,

      salary_paid = ?

      WHERE id = ?`;

  db.query(

    sql,

    [

      employee_id,

      name,

      department,

      position,

      basic_salary,

      da,

      hra,

      gsli,

      increment_amt,

      deduction,

      house_loan,

      gpf_deduction,

      other_insurance,

      medical_insurance,

      attendance,

      final_salary,

      salary_paid,

      id

    ],

    (err, result) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);

      }

      res.json({
        success: true,
        message:
          "Employee updated successfully"
      });

    }

  );

});



// ======================================
// DELETE EMPLOYEE
// ======================================

router.delete("/:id", (req, res) => {

  const id =
    req.params.id;

  const sql =
    "DELETE FROM employees WHERE id = ?";

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);

      }

      res.json({
        success: true,
        message:
          "Employee deleted successfully"
      });

    }
  );

});



module.exports = router;