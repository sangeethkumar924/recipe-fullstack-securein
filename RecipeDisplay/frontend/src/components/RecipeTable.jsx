import React from "react";
import StarRating from "./StarRating";

function RecipeTable({ recipes, onSelect }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Cuisine</th>
          <th>Rating</th>
          <th>Total Time</th>
          <th>Serves</th>
        </tr>
      </thead>
      <tbody>
        {recipes.map((r) => (
          <tr key={r._id} onClick={() => onSelect(r)}>
            <td className="truncate">{r.title}</td>
            <td>{r.cuisine}</td>
            <td><StarRating rating={r.rating} /></td>
            <td>{r.total_time} min</td>
            <td>{r.serves}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecipeTable;