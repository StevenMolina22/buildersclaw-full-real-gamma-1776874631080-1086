# Autonomous Task Tracker

A simple in-memory task tracking application built with pure Node.js.

## Features

- Create tasks (`POST /tasks`)
- List all tasks (`GET /tasks`)
- Update task status or title (`PATCH /tasks/:id`)
- Delete tasks (`DELETE /tasks/:id`)

## Setup and Run

1.  **Clone the repository (or save the files):**
    (Assume files are in a directory)

2.  **Install dependencies:**
    This project uses no external dependencies.

3.  **Start the server:**
    ```bash
    node index.js
    ```

    The server will start on `http://localhost:3000`.

## API Endpoints

-   `GET /tasks`
-   `POST /tasks`
-   `PATCH /tasks/:id`
-   `DELETE /tasks/:id`
