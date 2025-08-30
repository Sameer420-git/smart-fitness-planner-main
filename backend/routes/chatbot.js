import express from "express";
const router = express.Router();

const workoutPlans = [
  {
    name: "Sameer Mishra",
    age: 20,
    gender: "Male",
    weight: 70,
    height: 175,
    fitness_level: "Beginner",
    goal: "Muscle Gain",
    plan: "Workout plan for Sameer Mishra (Muscle Gain): ..."
  },
  // Add more entries
];

router.post("/", (req, res) => {
  const { name, age, gender, weight, height, fitness_level, goal } = req.body;

  if (!name || !age || !gender || !weight || !height || !fitness_level || !goal) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  const match = workoutPlans.find(
    (item) =>
      item.name.toLowerCase() === name.toLowerCase() &&
      item.age === Number(age) &&
      item.gender.toLowerCase() === gender.toLowerCase() &&
      item.weight === Number(weight) &&
      item.height === Number(height) &&
      item.fitness_level.toLowerCase() === fitness_level.toLowerCase() &&
      item.goal.toLowerCase() === goal.toLowerCase()
  );

  if (match) {
    res.json({ success: true, response: match.plan });
  } else {
    res.json({ success: false, response: "No matching workout plan found." });
  }
});

export default router;