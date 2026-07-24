from flask import Flask, jsonify, request

app = Flask(__name__)

services = {
    "male": [
        {"name": "Classic Fade Cut", "price": 499},
        {"name": "Executive Beard & Hair", "price": 699},
        {"name": "Bold Texture Cut", "price": 799},
    ],
    "female": [
        {"name": "Silk Layer Cut", "price": 849},
        {"name": "Luxury Blowout Finish", "price": 899},
        {"name": "Bridal Styling Session", "price": 1499},
    ],
    "treatments": [
        {"name": "Hydra Glow Facial", "price": 799},
        {"name": "Gold Peel Facial", "price": 1099},
        {"name": "Beard Revival Care", "price": 549},
        {"name": "Hair Repair Therapy", "price": 999},
    ],
}

@app.get("/")
def home():
    return jsonify({"message": "Blue Intense Unisex Salon API is running."})

@app.get("/api/services")
def get_services():
    return jsonify(services)

@app.post("/api/book")
def book_service():
    payload = request.get_json(silent=True) or {}
    name = payload.get("name", "Guest")
    service = payload.get("service", "General grooming")
    phone = payload.get("phone", "N/A")

    return jsonify({
        "status": "success",
        "message": f"Booking request received for {name} for {service}.",
        "contact": phone,
    })


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
