import React from "react";
import "./WorkoutPlan.css";

// In WorkoutPlan.jsx
const WorkoutPlan = ({ details, plan }) => (
  <div className="workout-plan">
    <h2>Your Workout Plan</h2>
    {details && (
      <div>
        <p><strong>Name:</strong> {details.name}</p>
        <p><strong>Age:</strong> {details.age}</p>
        <p><strong>Gender:</strong> {details.gender}</p>
        <p><strong>Weight:</strong> {details.weight} kg</p>
        <p><strong>Height:</strong> {details.height} cm</p>
        <p><strong>Fitness Level:</strong> {details.fitness_level}</p>
        <p><strong>Goal:</strong> {details.goal}</p>
      </div>
    )}
    {plan ? <pre>{plan}</pre> : <p>Enter details to get a plan!</p>}
  </div>
);

export default WorkoutPlan;