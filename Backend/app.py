from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)

CORS(app)

# =====================================
# DATABASE CONNECTION
# =====================================

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="AntariksH@23",
    database="payroll"
)

cursor = db.cursor(dictionary=True, buffered=True)

# =====================================
# SALARY CALCULATION
# =====================================

def calculate_final_salary(

    basic_salary,

    da,

    hra,

    gsli,

    increment_amt,

    deduction,

    house_loan,

    gpf_deduction,

    other_insurance,

    medical_insurance

):

    final_salary = (

        basic_salary

        + da

        + hra

        + increment_amt

        - gsli

        - deduction

        - house_loan

        - gpf_deduction

        - other_insurance

        - medical_insurance

    )

    return final_salary


# =====================================
# GET ALL EMPLOYEES
# =====================================

@app.route('/api/employees', methods=['GET'])
def get_employees():

    cursor.execute(
        "SELECT * FROM employees"
    )

    employees = cursor.fetchall()

    return jsonify(employees)


# =====================================
# GET SINGLE EMPLOYEE
# =====================================

@app.route('/api/employees/<int:id>', methods=['GET'])
def get_employee(id):

    cursor.execute(

        "SELECT * FROM employees WHERE id=%s",

        (id,)

    )

    employee = cursor.fetchone()

    return jsonify(employee)


# =====================================
# ADD EMPLOYEE
# =====================================

@app.route('/api/employees', methods=['POST'])
def add_employee():

    data = request.json

    employee_id = data.get('employee_id')

    name = data.get('name')

    department = data.get('department')

    position = data.get('position')

    basic_salary = int(
        data.get('basic_salary')
    )

    da = int(
        data.get('da')
    )

    hra = int(
        data.get('hra')
    )

    gsli = int(
        data.get('gsli')
    )

    increment_amt = int(
        data.get('increment_amt')
    )

    deduction = int(
        data.get('deduction')
    )

    house_loan = int(
        data.get('house_loan')
    )

    gpf_deduction = int(
        data.get('gpf_deduction')
    )

    other_insurance = int(
        data.get('other_insurance')
    )

    medical_insurance = int(
        data.get('medical_insurance')
    )

    attendance = int(
        data.get('attendance')
    )

    salary_paid = int(
        data.get('salary_paid', 0)
    )

    # FINAL SALARY

    final_salary = calculate_final_salary(

        basic_salary,

        da,

        hra,

        gsli,

        increment_amt,

        deduction,

        house_loan,

        gpf_deduction,

        other_insurance,

        medical_insurance

    )

    query = '''

    INSERT INTO employees (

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

    VALUES (

        %s,%s,%s,%s,%s,%s,%s,%s,%s,

        %s,%s,%s,%s,%s,%s,%s,%s

    )

    '''

    values = (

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

    cursor.execute(
        query,
        values
    )

    db.commit()

    return jsonify({

        "success": True,

        "message":
        "Employee added successfully"

    })


# =====================================
# UPDATE EMPLOYEE
# =====================================

@app.route('/api/employees/<int:id>', methods=['PUT'])
def update_employee(id):

    data = request.json

    employee_id = data.get('employee_id')

    name = data.get('name')

    department = data.get('department')

    position = data.get('position')

    basic_salary = int(
        data.get('basic_salary')
    )

    da = int(
        data.get('da')
    )

    hra = int(
        data.get('hra')
    )

    gsli = int(
        data.get('gsli')
    )

    increment_amt = int(
        data.get('increment_amt')
    )

    deduction = int(
        data.get('deduction')
    )

    house_loan = int(
        data.get('house_loan')
    )

    gpf_deduction = int(
        data.get('gpf_deduction')
    )

    other_insurance = int(
        data.get('other_insurance')
    )

    medical_insurance = int(
        data.get('medical_insurance')
    )

    attendance = int(
        data.get('attendance')
    )

    salary_paid = int(
        data.get('salary_paid', 0)
    )

    final_salary = calculate_final_salary(

        basic_salary,

        da,

        hra,

        gsli,

        increment_amt,

        deduction,

        house_loan,

        gpf_deduction,

        other_insurance,

        medical_insurance

    )

    query = '''

    UPDATE employees SET

        employee_id=%s,

        name=%s,

        department=%s,

        position=%s,

        basic_salary=%s,

        da=%s,

        hra=%s,

        gsli=%s,

        increment_amt=%s,

        deduction=%s,

        house_loan=%s,

        gpf_deduction=%s,

        other_insurance=%s,

        medical_insurance=%s,

        attendance=%s,

        final_salary=%s,

        salary_paid=%s

    WHERE id=%s

    '''

    values = (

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

    )

    cursor.execute(
        query,
        values
    )

    db.commit()

    return jsonify({

        "success": True,

        "message":
        "Employee updated successfully"

    })


# =====================================
# DELETE EMPLOYEE
# =====================================

@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):

    cursor.execute(

        "DELETE FROM employees WHERE id=%s",

        (id,)

    )

    db.commit()

    return jsonify({

        "success": True,

        "message":
        "Employee deleted successfully"

    })


# =====================================
# MARK SALARY AS PAID
# =====================================

@app.route(
    '/api/employees/pay/<int:id>',
    methods=['PUT']
)
def mark_salary_paid(id):

    cursor.execute(

        """
        UPDATE employees

        SET salary_paid = 1

        WHERE id = %s
        """,

        (id,)

    )

    db.commit()

    return jsonify({

        "success": True,

        "message":
        "Salary marked as paid"

    })


# =====================================
# MARK SALARY AS PENDING
# =====================================

@app.route(
    '/api/employees/pending/<int:id>',
    methods=['PUT']
)
def mark_salary_pending(id):

    cursor.execute(

        """
        UPDATE employees

        SET salary_paid = 0

        WHERE id = %s
        """,

        (id,)

    )

    db.commit()

    return jsonify({

        "success": True,

        "message":
        "Salary marked as pending"

    })


# =====================================
# AGENTIC AI
# =====================================

@app.route('/api/agent', methods=['GET'])
def run_agent():

    cursor.execute(
        "SELECT * FROM employees"
    )

    employees = cursor.fetchall()

    logs = []

    insights = []

    TOTAL_DAYS = 70

    for emp in employees:

        percentage = (
            emp['attendance']
            / TOTAL_DAYS
        ) * 100

        if percentage >= 75:

            status = "Good"

            action = "No action needed"

        elif percentage >= 50:

            status = "Average"

            action = "Monitor attendance"

        else:

            status = "Poor"

            action = "Issue warning"

        logs.append(
            f"{emp['name']} : {status}"
        )

        insights.append({

            "id": emp['id'],

            "employee_id":
            emp['employee_id'],

            "name":
            emp['name'],

            "department":
            emp['department'],

            "attendance":
            emp['attendance'],

            "percentage":
            round(percentage, 1),

            "status":
            status,

            "action":
            action

        })

    return jsonify({

        "logs": logs,

        "insights": insights

    })


# =====================================
# LOGIN API
# =====================================

@app.route('/api/login', methods=['POST'])
def login():

    data = request.json

    username = data.get('username')

    password = data.get('password')

    role = data.get('role')

    # ADMIN LOGIN

    if (

        role == "Admin"

        and

        username == "admin"

        and

        password == "admin123"

    ):

        return jsonify({

            "success": True,

            "user": {

                "username": "admin",

                "role": "Admin"

            }

        })

    # EMPLOYEE LOGIN

    if role == "Employee":

        expected_password = f"emp{username}"

        if password == expected_password:

            return jsonify({

                "success": True,

                "user": {

                    "username": username,

                    "role": "Employee"

                }

            })

    return jsonify({

        "success": False

    })


# =====================================
# COMPLAINTS MODULE
# =====================================

@app.route('/api/complaints', methods=['POST'])
def add_complaint():

    data = request.json

    employee_id = data.get('employee_id')

    employee_name = data.get('employee_name')

    complaint_type = data.get('complaint_type')

    message = data.get('message')

    cursor.execute(

        """
        INSERT INTO complaints

        (
            employee_id,
            employee_name,
            complaint_type,
            message
        )

        VALUES (%s, %s, %s, %s)
        """,

        (

            employee_id,

            employee_name,

            complaint_type,

            message

        )

    )

    db.commit()

    return jsonify({

        "message":
        "Complaint submitted"

    })


@app.route('/api/complaints', methods=['GET'])
def get_complaints():

    cursor.execute(

        """
        SELECT * FROM complaints
        ORDER BY created_at DESC
        """

    )

    complaints = cursor.fetchall()

    return jsonify(complaints)


@app.route('/api/complaints/<int:id>', methods=['PUT'])
def update_complaint_status(id):

    data = request.json

    status = data.get('status')

    cursor.execute(

        """
        UPDATE complaints

        SET status=%s

        WHERE id=%s
        """,

        (status, id)

    )

    db.commit()

    return jsonify({

        "message":
        "Complaint updated"

    })


# =====================================
# RUN SERVER
# =====================================

if __name__ == '__main__':

    app.run(debug=True)