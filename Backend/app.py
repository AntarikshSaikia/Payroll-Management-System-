from flask import Flask, request, jsonify
import mysql.connector

app = Flask(__name__)

# 🔹 DATABASE CONNECTION
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="AntariksH@23",
    database="payroll"
)

cursor = db.cursor()

# 🔹 HELPER FUNCTIONS

def calculate_salary(base_salary, attendance):
    if attendance >= 26:
        return base_salary
    else:
        deduction = (26 - attendance) * 200
        return base_salary - deduction


def get_status(attendance):
    if attendance > 25:
        return "Excellent"
    elif attendance >= 20:
        return "Good"
    else:
        return "Poor"


# 🔹 ADD EMPLOYEE
@app.route('/api/employees', methods=['POST'])
def add_employee():
    try:
        data = request.json

        name = data.get("name")
        position = data.get("position")
        salary = data.get("salary")
        attendance = data.get("attendance")

        # 🔥 NEW LOGIC
        final_salary = calculate_salary(salary, attendance)

        cursor.execute(
            "INSERT INTO employees (name, position, salary, attendance) VALUES (%s, %s, %s, %s)",
            (name, position, final_salary, attendance)
        )

        db.commit()

        return {"message": "Employee added successfully"}

    except Exception as e:
        return {"error": str(e)}, 500


# 🔹 GET ALL EMPLOYEES
@app.route('/api/employees', methods=['GET'])
def get_employees():
    try:
        cursor.execute("SELECT * FROM employees")
        employees = cursor.fetchall()

        result = []

        for emp in employees:
            emp_dict = {
                "id": emp[0],
                "name": emp[1],
                "position": emp[2],
                "salary": emp[3],
                "attendance": emp[4],
                "status": get_status(emp[4])  # 🔥 NEW FIELD
            }
            result.append(emp_dict)

        return jsonify(result)

    except Exception as e:
        return {"error": str(e)}, 500


# 🔹 DELETE EMPLOYEE
@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    try:
        cursor.execute("DELETE FROM employees WHERE id=%s", (id,))
        db.commit()
        return {"message": "Employee deleted successfully"}

    except Exception as e:
        return {"error": str(e)}, 500


# 🔹 SEARCH EMPLOYEE
@app.route('/api/search', methods=['GET'])
def search_employee():
    try:
        name = request.args.get('name')

        cursor.execute(
            "SELECT * FROM employees WHERE name LIKE %s",
            (f"%{name}%",)
        )

        data = cursor.fetchall()

        result = []
        for emp in data:
            result.append({
                "id": emp[0],
                "name": emp[1],
                "position": emp[2],
                "salary": emp[3],
                "attendance": emp[4],
                "status": get_status(emp[4])
            })

        return jsonify(result)

    except Exception as e:
        return {"error": str(e)}, 500


# 🔹 STATS API
@app.route('/api/stats', methods=['GET'])
def stats():
    try:
        cursor.execute("SELECT COUNT(*), AVG(salary) FROM employees")
        result = cursor.fetchone()

        return {
            "total_employees": result[0],
            "average_salary": float(result[1]) if result[1] else 0
        }

    except Exception as e:
        return {"error": str(e)}, 500


# 🔹 RUN SERVER
if __name__ == '__main__':
    app.run(debug=True)