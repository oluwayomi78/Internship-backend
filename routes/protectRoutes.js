app.get("/api/dashboard", protect, (req, res) => {
  res.json({ message: "Welcome to dashboard" });
});