from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)   # 🔥 VERY IMPORTANT (fixes Network Error)

# 🔹 DATABASE CONNECTION
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="AntariksH@23",
    database="payroll"
)

cursor = db.cursor(dictionary=True)

# -----------------------------------
# ✅ GET ALL EMPLOYEES
# -----------------------------------
@app.route('/api/employees', methods=['GET'])
def get_employees():
    cursor.execute("SELECT * FROM employees")
    data = cursor.fetchall()
    return jsonify(data)

# -----------------------------------
# ✅ ADD EMPLOYEE
# -----------------------------------
@app.route('/api/employees', methods=['POST'])
def add_employee():
    data = request.json

    name = data.get("name")
    position = data.get("position")
    salary = data.get("salary")
    attendance = data.get("attendance")

    cursor.execute(
        "INSERT INTO employees (name, position, salary, attendance) VALUES (%s, %s, %s, %s)",
        (name, position, salary, attendance)
    )
    db.commit()

    return {"message": "Employee added successfully"}

# -----------------------------------
# ✅ DELETE EMPLOYEE
# -----------------------------------
@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    try:
        cursor.execute("DELETE FROM employees WHERE id = %s", (id,))
        db.commit()
        return {"message": "Employee deleted successfully"}
    except Exception as e:
        return {"error": str(e)}, 500

# -----------------------------------
# ✅ AI AGENT (OPTIONAL)
# -----------------------------------
@app.route('/api/agent', methods=['GET'])
def run_agent():
    logs = []

    cursor.execute("SELECT * FROM employees")
    employees = cursor.fetchall()

    for emp in employees:
        if emp['salary'] and emp['salary'] > 40000:
            new_salary = int(emp['salary']) - 500
            cursor.execute(
                "UPDATE employees SET salary = %s WHERE id = %s",
                (new_salary, emp['id'])
            )
            logs.append(f"{emp['name']} salary reduced")

    db.commit()
    return jsonify(logs)

# -----------------------------------
# RUN SERVER
# -----------------------------------
if __name__ == '__main__':
    app.run(debug=True)