from flask import Flask, render_template, request, jsonify
import hashlib

app = Flask(__name__)

CORRECT_FLAG = "SECURINETSEPS{comerade-hannibal_baseball-bat_reception-desk_fight-for-a-revolution}"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/case")
def case():
    return render_template("case.html")

@app.route("/api/submit", methods=["POST"])
def submit():
    data = request.get_json()
    flag = data.get("flag", "").strip()
    if flag == CORRECT_FLAG:
        return jsonify({"success": True, "message": "CASE SOLVED! You found the killer."})
    else:
        return jsonify({"success": False, "message": "Wrong answer, Detective. Keep digging."})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)