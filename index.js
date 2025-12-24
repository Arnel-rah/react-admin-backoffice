const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// FAKE DATABASE
const users = [];
for (let i = 1; i <= 50; i++) {
  users.push({
    id: i,
    name: `User ${i}`,
    email: `user${i}@mail.com`,
  });
}

/**
 * GET LIST (React Admin)
 * URL example:
 * /users?_page=1&_perPage=10
 */
app.get("/users", (req, res) => {
  const page = parseInt(req.query._page) || 1;
  const perPage = parseInt(req.query._perPage) || 10;

  const start = (page - 1) * perPage;
  const end = start + perPage;

  const paginatedUsers = users.slice(start, end);

  // IMPORTANT POUR REACT ADMIN
  res.setHeader(
    "Content-Range",
    `users ${start}-${end - 1}/${users.length}`
  );
  res.setHeader("Access-Control-Expose-Headers", "Content-Range");

  res.json(paginatedUsers);
});

/**
 * GET ONE
 */
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  res.json(user);
});

/**
 * CREATE
 */
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    ...req.body,
  };
  users.push(newUser);
  res.json(newUser);
});

/**
 * UPDATE
 */
app.put("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  users[index] = { ...users[index], ...req.body };
  res.json(users[index]);
});

/**
 * DELETE
 */
app.delete("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  users.splice(index, 1);
  res.json({ success: true });
});

app.listen(3001, () => {
  console.log("API running on http://localhost:3001");
});
