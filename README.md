# Address Book Project

This project is a full-stack address book application with a Node.js/TypeScript backend (API) and a Vue 3 frontend. It uses Docker for backend containerization and Vitest for testing.

---

## Solution

This is a simple address book app with some basic functionality meant to really just handle the topic with no overhead. This app is a monorepo with both the API and frontend directory all under the same roof, as this project is unlikely to be expanded to the point where this becomes cumbersome.

For the frontend, I used Vue3 with TS, Naive UI, and Vitest for this app, as Vue 3 is very relevant, and Naive UI seemed like a good, lightweight way to add the components I wanted, those being a data table, modals, and handful of other small UI components. Speaking of components, even though this could have been a single page project entirely, I wanted to demonstrate use of components as well as cutting down on the length of the home file, so I split out the modals for both creating and editing contacts. While the create component I'm happy with, the edit component needed to be simplified for time, as trying to pass in the parameters of both custom fields and a contact object grew to be unwieldy. If this project were to expand or be refactored, I would want to go back to fix this to keep things uniform. In terms of UI design I kept it as simple as possible and utilized Naive UI's vanilla look to keep design time down, and having a table with some buttons seemed the most direct way to accomplish this. There are a few frontend tests, but they mostly target the modals and this is where the bulk of things going wrong would happen.

Regarding the API, It uses Node.js, TS, and MySQL in terms of language and Docker to containerize it. These languages I wanted to brush up on as I'm not the most experienced in them, and then added docker since it's incredibly useful. I didn't use an ORM for this project, as the syntax for what was needed was exceedingly simple and it would be unneeded overhead in this case. For the one endpoint it currently has, it utilizes RESTful methods and direct parameterized SQL to accomplish what it needs to. In order to handle the DB correctly, I added a sample .env, which while it is located in this repo and not hidden, I figured ease of use was more important here than having a secure and hidden .env. In addition to handle testing and not introducing test data to the production DB, there is an additional .env.test that allows the test utils to hook into a separate test DB for the somewhat simple suite of backend tests here, and would be easily added to other tests if they need.

This project proved to be a bit of a challenge in places. Setting up some of the things I wanted, like Docker with MySQL, Naive UI, and the tests for both ends all proved to have some challenge associated with them. It was mostly getting them to function initially with either configs or working with this project's setup, but once these things were implemented, they weren't too difficult to work with. For testing, while the front end was mostly simple, I did fail to get a test working for the modal submits, for whatever reason the wrapper wouldn't pick up the submit emit, but it could pick up other test emits. I would want to take a closer look if this were to be expanded as that is an important function to have.

Things I would want to add next would be pagination for the table that would be active only for larger datasets, a search function that could work with this pagination, fixing the above tests, adding input validations, and abstracting the update component more. In the end, I'm pleased that I was able to branch out and tackle something that I'm not entirely familiar with and end up with something decent even if I didn't get to everything I wanted to. I feel this was a good learning opportunity in getting to set things up. If I were to do this again, I would take it slower with documentation. Alot of the big issues stated above came from not looking close enough and trying to quickly get things setup, and that decision ended up costing time that substantially ate into what I wanted to do.

## Running and Testing this Repository

## Getting Started

First, clone this repository to your local machine:

```
git clone https://github.com/ThomMcCoppin/Address-Book-Project
cd ./Address-Book-Project
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/) (for API)

---

## Project Structure

- `api/` — Node.js/TypeScript backend API (Dockerized)
- `frontend/` — Vue 3 frontend (Vite, Vitest)

---

## 1. Running the Backend API

### Using Docker Compose (Recommended)

```
cd api
sudo docker-compose up --build
```

- The API will be available at `http://localhost:3000` (or as configured).
- To stop and remove containers/volumes:
  ```
  sudo docker-compose down -v
  ```

## 2. Running the Frontend

1. Install dependencies:
   ```
   cd frontend
   npm install
   ```
2. Start the development server:
   ```
   npm run dev
   ```
3. Open the app in your browser at the URL shown in the terminal (usually `http://localhost:5173`).

---

## 3. Running Tests

### Backend API Tests

Ensure privileges are granted for test database in your MySQL:

GRANT ALL PRIVILEGES ON addressbook_test.* TO 'user'@'%';

- From the `api` directory:
  ```
  npx vitest
  ```

### Frontend Unit Tests (Vitest)

- From the `frontend` directory:
  ```
  npx vitest
  ```

---

## 4. Environment Variables

- See `api/.env` for environment variable configuration.

---

## 5. Useful Commands

| Command                        | Description                      |
|-------------------------------|----------------------------------|
| `npm run dev`                  | Start dev server (API/Frontend)  |
| `npm run build`                | Build for production             |
| `npm run test`                 | Run tests                        |
| `docker-compose up --build`    | Start API with Docker            |
| `docker-compose down -v`       | Stop and remove API containers   |

---

## 6. Troubleshooting

- Ensure Docker is running for API containerization.
- Use `sudo` with Docker commands if you encounter permission issues.
- If ports are in use, stop other services or change the port in config files.

---

## 7. License

MIT License (see LICENSE file if present)
