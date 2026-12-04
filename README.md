# Student Records Manager

## Team Members and Roles

| Name | Role |
|---|---|
| Jalbuena, Khevin Franz E. | Team Leader |
| Huit, James Dominic L. | Full Stack Developer |
| Ignacio, Brent Michael S. | Full Stack Developer |
| Ilagan, Kristia Grace | Full Stack Developer / UI |

## Docker Setup

1. Install and open Docker Desktop.
2. Open the project folder in VS Code.
3. Open the terminal in the project root directory (the folder containing `docker-compose.yml`).
4. Build and start the Docker containers:

```bash
docker compose up -d --build
```

5. Wait for the containers to start.

## Import the Database

1. Open phpMyAdmin:

   http://localhost:8081

2. Log in using:

   - **Username:** root
   - **Password:** rootpassword

3. Click the **Import** tab.
4. Click **Choose File** and select `src/student-records-crud/database/database.sql`.
5. Click **Import** or **Go**.
6. After importing the database, select `student_records`.
7. Open the **Import** tab again.
8. Select `src/student-records-crud/database/seed.sql`.
9. Click **Import** or **Go** to insert the five sample student records.

## Run the Application

After starting Docker and importing the database:

1. Open your browser.
2. Visit the application:
   http://localhost:8083/student-records-crud/

# Our Team Motto
- Team Motto: MAMAMOCODE - Michael
- Team Motto: Bugs fear us.
- Team motto: kaya natin 'to guys
- Team Motto: MAMAMOCODE - Michael
