# ☕ BrewVote – Coffee Rating Studio

<p align="center">
  **Discover. Vote. Celebrate Your Favourite Brew.**
</p>

<p align="center">
  A simple, interactive and database-powered coffee voting application where every vote counts!
</p>

<p align="center">
  <a href="https://coffeeratingapplication.onrender.com/">
    <img src="https://img.shields.io/badge/☕_EXPLORE_LIVE_APP-BREWVote-8B4513?style=for-the-badge&labelColor=2B160C" alt="Explore BrewVote Live Application">
  </a>
</p>

<p align="center">
  🚀 **[VISIT BrewVote – TRY IT LIVE] -> https://coffeeratingapplication.onrender.com/**
</p>

---

## 📌 Project Overview

**BrewVote – Coffee Rating Studio** is a web-based coffee voting application developed as part of the **VirtualWorks Full Stack Development Internship – Task 3**.

The application allows users to explore six different coffee varieties and vote for their favourite coffee. Every vote is recorded and stored in an SQLite database, ensuring that voting information remains available even after the server restarts.

It also features a live leaderboard that automatically ranks coffee varieties based on their total votes and highlights the current leader.

## 🎯 Project Objectives

- Develop an interactive coffee voting application.
- Store coffee details and vote counts using SQLite.
- Implement backend APIs using Python Flask.
- Ensure every vote is accurately recorded.
- Prevent vote loss during simultaneous requests using atomic database updates.
- Display coffee varieties in descending order of votes.
- Highlight the leading coffee variety.

## ✨ Key Features

- ☕ **Six Coffee Varieties:** Explore Cafe Mocha, Cappuccino, Cold Brew, Espresso, Filter Kaapi and Iced Latte.
- 🗳️ **Interactive Voting:** Cast a vote for your favourite coffee with a single click.
- 📊 **Live Leaderboard:** Automatically ranks coffee varieties based on votes.
- 🏆 **Leader Highlighting:** Highlights the coffee variety currently in first place.
- 💾 **Database Persistence:** Stores vote counts permanently using SQLite.
- ⚡ **Atomic Vote Updates:** Uses SQL `UPDATE` operations to prevent lost votes during simultaneous requests.
- 🔄 **Dynamic Updates:** Displays the latest vote count from the server response.
- 🛡️ **Error Handling:** Returns an appropriate 404 response when an unknown coffee item is requested.
- 📱 **Responsive Design:** Provides a clean interface across different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API development |
| SQLite | Database and persistent vote storage |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive voting and dynamic updates |
| Git & GitHub | Version control and source code hosting |
| Render | Live application deployment |

## 🖥️ Application Preview

### 1. BrewVote Homepage

Displays the application title, total votes, live leaderboard and all six coffee varieties.

**Screenshot:**

<!-- Add your homepage screenshot below -->

<img width="1920" height="1080" alt="Screenshot 2026-12-15 175036" src="https://github.com/user-attachments/assets/afcb4ab2-ff7e-49f4-b293-3743173053d5" />


### 2. Coffee Voting

Users can vote for their favourite coffee using the Vote button.

**Screenshot:**

<!-- Add your voting screenshot below -->

<img width="1920" height="1080" alt="Screenshot 2026-12-15 175100" src="https://github.com/user-attachments/assets/2a246b6c-e0a3-4b58-a443-95ad5d2e8198" />


### 3. Live Leaderboard

The leaderboard automatically updates the rankings according to the recorded votes and highlights the current leader.

**Screenshot:**

<!-- Add your leaderboard screenshot below -->

<img width="1920" height="1080" alt="Screenshot 2026-12-15 175124" src="https://github.com/user-attachments/assets/fa34dece-570b-45d1-a588-6b44f015f944" />


### 4. Updated Vote Count

Displays the updated vote count and a confirmation message after a successful vote.

**Screenshot:**

<!-- Add your updated vote screenshot below -->

<img width="1920" height="1080" alt="Screenshot 2026-12-15 175205" src="https://github.com/user-attachments/assets/257b986a-d6a1-4f19-afeb-dc2af2fa3b4a" />


## ☕ Available Coffee Varieties

| S.No | Coffee Name | Description |
|---|---|---|
| 1 | Cafe Mocha | Espresso, chocolate and steamed milk. |
| 2 | Cappuccino | Espresso with steamed milk and a thick layer of milk foam. |
| 3 | Cold Brew | Coffee steeped in cold water for many hours. |
| 4 | Espresso | A small, strong shot made by pushing hot water through finely ground coffee. |
| 5 | Filter Kaapi | South Indian coffee with chicory, brewed in a steel filter and mixed with hot milk. |
| 6 | Iced Latte | Espresso and cold milk served over ice. |

## ⚙️ Application Workflow

1. The Flask application starts and initializes the SQLite database.
2. Coffee records are created using the supplied database schema and seed data.
3. The frontend requests the available coffee items from the backend.
4. The backend retrieves the coffee names and vote counts from SQLite.
5. When a user clicks **Vote**, a POST request is sent to the server.
6. The server performs an atomic SQL update to increment the selected coffee's vote count.
7. The updated vote count is returned to the frontend.
8. The leaderboard refreshes and displays the latest rankings.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/items` | Retrieves all coffee varieties and their vote counts. |
| POST | `/vote/<id>` | Adds one vote to the selected coffee item. |

**Error Handling:**

- Returns HTTP `404 Not Found` when voting for a coffee item that does not exist.
- Uses an atomic SQL update to ensure simultaneous votes are not lost.

## 🗄️ Database Design

The application uses **SQLite** to store coffee information and voting data.

**Table: `items`**

| Column | Description |
|---|---|
| id | Unique identifier for each coffee variety |
| name | Name of the coffee |
| votes | Total number of votes received |

The database is initialized with six coffee varieties. Vote counts are stored in the database, so they remain available after a server restart.

### Atomic Vote Update

The application uses the following SQL operation to update votes:

```sql
UPDATE items
SET votes = votes + 1
WHERE id = ?;
```

This operation ensures that each incoming vote is added directly to the stored count without relying on an outdated value read by the application.

## 🚀 How to Run Locally

### Prerequisites

- Python 3.9 or later
- pip package manager
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Hariezwar/CoffeeRatingApplication.git
```

### Step 2: Navigate to the Project Folder

```bash
cd CoffeeRatingApplication
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Start the Application

Follow the starter project's instructions to initialize the database and run the Flask application. For example, if the entry point is `app.py`:

```bash
python app.py
```

### Step 5: Open in Browser

```text
http://127.0.0.1:5000/
```

## 🧪 Testing

The project includes an automated checker to verify voting functionality.

Run the checker:

```bash
python check_votes.py
```

To verify that votes remain stored after restarting the server:

```bash
python check_votes.py --after-restart
```

The checks cover:

- Recording multiple votes.
- Handling simultaneous voting requests.
- Returning 404 for an unknown coffee item.
- Preserving vote counts after a server restart.

*Run the checker successfully before marking the tests as passed.*

## 🌐 Live Deployment

<p align="center">
  <a href="https://coffeeratingapplication.onrender.com/">
    <img src="https://img.shields.io/badge/☕_BREWVote-LIVE_ON_RENDER-8B4513?style=for-the-badge&labelColor=2B160C" alt="BrewVote Live on Render">
  </a>
</p>

<p align="center">
  ### ☕ Ready to discover your favourite brew?
  **Explore six coffee varieties, cast your vote and watch the leaderboard!**
</p>

<p align="center">
  <a href="https://coffeeratingapplication.onrender.com/">
    <img src="https://img.shields.io/badge/🚀_LAUNCH_BREWVote-CLICK_HERE-DAA520?style=for-the-badge&labelColor=3B2115" alt="Launch BrewVote">
  </a>
</p>

**Live Application:** https://coffeeratingapplication.onrender.com/

**GitHub Repository:** https://github.com/Hariezwar/CoffeeRatingApplication

## 🔮 Future Enhancements

- User authentication and personalized voting.
- Coffee reviews and rating options.
- Voting analytics and visual charts.
- Additional coffee varieties.
- Enhanced mobile experience.
- Individual voting history.

## 👨‍💻 Internship Details

**Internship:** VirtualWorks – Full Stack Development Internship

**Task:** Task 3 – Coffee Rating Application

**Project Name:** BrewVote – Coffee Rating Studio

**Developer:** Hariezwar U

**GitHub:** [Hariezwar](https://github.com/Hariezwar)

## 📜 License

This project is developed for educational and internship purposes. The source code is available under the MIT License, as specified in the repository.

---

<p align="center">
  **☕ BrewVote – Every Vote Makes a Difference!**
</p>

<p align="center">
  Made with ❤️ as part of the VirtualWorks Full Stack Development Internship.
</p>
