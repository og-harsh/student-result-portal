import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'mylibs'))

# Yahan se tumhara purana code shuru hoga...

from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd

app = Flask(__name__)
CORS(app)

# read csv
df = pd.read_csv("bcaproject.csv")
df.columns = df.columns.str.strip()


# =====================
# Home Route
# =====================
@app.route("/")
def home():
    return "Student Result API Running"


# =====================
# Get Students
# =====================
@app.route("/students", methods=["GET"])
def students():

    names = df["Name"].unique().tolist()

    return jsonify(names)


# =====================
# Predict Result
# =====================
@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    name = data["name"]
    semester = data["semester"]

    result = df[(df["Name"] == name) & (df["Semester"] == semester)]

    if result.empty:
        return jsonify({"error": "Result not found"})

    row = result.iloc[0]

    sgpa = float(row["SGPA"])

    # grade logic
    if sgpa >= 9:
        grade = "A+"
    elif sgpa >= 8:
        grade = "A"
    elif sgpa >= 7:
        grade = "B+"
    elif sgpa >= 6:
        grade = "B"
    elif sgpa >= 5:
        grade = "C"
    else:
        grade = "F"

    # status logic
    if sgpa >= 5:
        status = "Pass"
    else:
        status = "Fail"

    response = {

        "Name": row["Name"],
        "Semester": row["Semester"],
        "Total Marks": int(row["Total Marks"]),
        "SGPA": sgpa,
        "CGPA": float(row["CGPA"]),
        "Attendance": int(row["Attendance"]),
        "Grade": grade,
        "Status": status

    }

    return jsonify(response)


# =====================
# Performance Analysis
# =====================
@app.route("/performance", methods=["GET"])
def performance():

    # last semester CGPA
    latest = df.sort_values("Semester").groupby("Name").last().reset_index()

    top3 = latest.sort_values(by="CGPA", ascending=False).head(3)

    result = []

    for _, row in top3.iterrows():

        result.append({
            "Name": row["Name"],
            "CGPA": float(row["CGPA"])
        })

    return jsonify(result)

@app.route("/top3", methods=["GET"])
def top3():

    latest = df.sort_values("Semester").groupby("Name").last().reset_index()

    top_students = latest.sort_values(by="CGPA", ascending=False).head(3)

    result = []

    for _, row in top_students.iterrows():
        result.append({
            "name": row["Name"],
            "cgpa": float(row["CGPA"])
        })

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)