# BrewVote – Coffee Rating Studio

**Discover. Vote. Celebrate Your Favourite Brew.**

BrewVote is a full-stack Coffee Rating Application built for **Task 3** of the **VirtualWorks Full Stack Development Internship**. Users can browse six coffee varieties, view a live leaderboard, and vote for their favourites with every vote persisted atomically in an SQLite database.

---

## Objectives & Features

- **Atomic Voting**: Uses `UPDATE items SET votes = votes + 1 WHERE id = ?` in SQLite so concurrent votes never suffer from lost updates.
- **Persistent Storage**: All vote counts are stored in `coffee.db` and survive server restarts.
- **Live Leaderboard & Dynamic Leader Highlight**: Automatically sorts coffee varieties by vote count (highest first) and highlights the current leader.
- **Responsive Coffee-Themed UI**: Warm cream, espresso, and caramel palette with custom SVG icons, hover transitions, and mobile-friendly grid layout.
- **Graceful Error Handling**: Displays clear status and error messages from the Flask API.

---

## Technologies Used

- **Backend**: Python, Flask, SQLite (`sqlite3`)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Fetch API
- **Deployment**: Gunicorn, Render-ready (`PORT` env var, `0.0.0.0` binding)

---

## API Documentation

### `GET /items`
Returns all coffee items sorted by vote count in descending order.

- **Response (`200 OK`)**:
```json
[
  { "id": 1, "name": "Filter Kaapi", "votes": 102 },
  { "id": 2, "name": "Espresso", "votes": 0 }
]
```

### `POST /items/<id>/vote`
Atomically increments the vote count for the specified coffee item by `1`.

- **Response (`200 OK`)**:
```json
{ "id": 1, "name": "Filter Kaapi", "votes": 103 }
```
- **Response (`404 Not Found`)** when `id` does not exist:
```json
{ "error": "Coffee with id 999 not found." }
```

---

## Installation & Local Execution

1. Navigate to the `starter` directory:
   ```bash
   cd virtualworks-full-stack-development-task-3/starter
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS / Linux:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask server:
   ```bash
   python app.py
   ```
5. Open `http://127.0.0.1:5000` in your browser.

---

## Project Folder Structure

```text
virtualworks-full-stack-development-task-3/
├── check_votes.py          # Official API & concurrency test script
├── coffees.json            # Coffee metadata & icon paths
├── README.md               # Project documentation
└── starter/
    ├── app.py              # Flask backend & SQLite API
    ├── Procfile            # Render/Gunicorn start command
    ├── requirements.txt    # Python dependencies (flask, gunicorn)
    ├── schema.sql          # SQLite schema & seed data
    └── static/
        ├── index.html      # Main HTML page
        ├── style.css       # Coffee-themed responsive styles
        ├── app.js          # Fetch API & dynamic UI rendering
        └── icons/          # Six supplied coffee SVG icons
```

---

## Testing Instructions & Results

With the server running in `starter/`:

1. Run the official test suite:
   ```bash
   python check_votes.py
   ```
   **Observed Result**:
   - `7 passed, 0 failed` (including 100 concurrent votes and 404 check for unknown IDs)

2. Stop and restart the server, then verify persistence:
   ```bash
   python check_votes.py --after-restart
   ```
   **Observed Result**:
   - `2 passed, 0 failed` (vote counts remained identical after restart)

---

## Screenshots

- *Desktop View*: `<!-- Add screenshot here -->`
- *Mobile View*: `<!-- Add screenshot here -->`

---

## Deployment

- **Render Deployment Link**: `<!-- Add your live Render URL here after deploying -->`
- **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT`

---

## Internship Information

- **Program**: VirtualWorks Full Stack Development Internship
- **Task**: Task 3 – Coffee Rating Application (BrewVote)
