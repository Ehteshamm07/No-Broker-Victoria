"""
NoBroker Victoria - Python (Flask) backend.

On Vercel this whole file is deployed as a single Python serverless function
(the `app` instance is auto-detected). It is the only part of the system that
holds the powerful Supabase service_role key, which is read from an environment
variable and is NEVER exposed to the browser.

Responsibilities:
  - Verify the caller's Supabase access token (JWT) on every request.
  - Read from / write to the `properties` table in Supabase.

Routes:
  GET  /api/health        -> simple health check
  POST /api/properties    -> create a property (auth required)
  GET  /api/properties    -> search properties by city + budget (auth required)
"""

import os
from flask import Flask, request, jsonify
from supabase import create_client, Client

app = Flask(__name__)

# --- Configuration from environment variables (never hardcode these) ---------
SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_SERVICE_ROLE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")


def get_supabase() -> Client:
    """Create a Supabase client using the server-only service role key."""
    if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
        raise RuntimeError(
            "Server is missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY "
            "environment variables."
        )
    return create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)


def get_authenticated_user():
    """
    Read the Bearer token from the Authorization header and ask Supabase who it
    belongs to. Returns the user object, or None if the token is missing/invalid.
    """
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None
    token = auth_header.split(" ", 1)[1].strip()
    if not token:
        return None
    try:
        client = get_supabase()
        result = client.auth.get_user(token)
        return result.user if result else None
    except Exception:
        return None


# --- CORS (only really needed when running the Vite dev server separately) ----
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "nobroker-victoria-api"})


@app.route("/api/properties", methods=["GET", "POST", "OPTIONS"])
def properties():
    if request.method == "OPTIONS":
        return ("", 204)

    # Every request must come from a signed-in user.
    user = get_authenticated_user()
    if user is None:
        return jsonify({"error": "Not authorised. Please sign in again."}), 401

    try:
        supabase = get_supabase()
    except RuntimeError as exc:
        return jsonify({"error": str(exc)}), 500

    # ---- Create a property -------------------------------------------------
    if request.method == "POST":
        body = request.get_json(silent=True) or {}
        city = (body.get("city") or "").strip()
        property_type = (body.get("property_type") or "").strip()
        contact = (body.get("contact") or "").strip()
        description = (body.get("description") or "").strip()
        try:
            rent = int(body.get("rent"))
        except (TypeError, ValueError):
            return jsonify({"error": "Rent must be a number."}), 400

        # Server-side validation (never trust the client alone).
        if len(city) < 2:
            return jsonify({"error": "A valid city is required."}), 400
        if not property_type:
            return jsonify({"error": "Property type is required."}), 400
        if rent < 500 or rent > 100000:
            return jsonify({"error": "Rent must be between $500 and $100,000."}), 400
        if not contact:
            return jsonify({"error": "Contact number is required."}), 400

        row = {
            "city": city,
            "property_type": property_type,
            "rent": rent,
            "contact": contact,
            "description": description or f"{property_type} in {city}, Victoria",
            "user_email": getattr(user, "email", None),
        }
        result = supabase.table("properties").insert(row).execute()
        return jsonify({"property": (result.data or [None])[0]}), 201

    # ---- Search properties -------------------------------------------------
    city = (request.args.get("city") or "").strip()
    try:
        budget = int(request.args.get("budget", "0"))
    except ValueError:
        budget = 0

    if len(city) < 2 or budget < 1:
        return jsonify({"error": "A city and a valid budget are required."}), 400

    result = (
        supabase.table("properties")
        .select("*")
        .ilike("city", city)  # case-insensitive exact match
        .lte("rent", budget)
        .order("created_at", desc=True)
        .execute()
    )
    return jsonify({"properties": result.data or []})


# Allows `python api/index.py` for quick local testing outside Vercel.
if __name__ == "__main__":
    app.run(port=5000, debug=True)
