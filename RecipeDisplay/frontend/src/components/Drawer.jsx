import React, { useState } from "react";

function Drawer({ recipe, onClose }) {
  const [expand, setExpand] = useState(false);

  return (
    <div className="drawer">
      <button className="close" onClick={onClose}>X</button>

      <h3>{recipe.title} - {recipe.cuisine}</h3>

      <p><strong>Description:</strong> {recipe.description}</p>

      <p>
        <strong>Total Time:</strong> {recipe.total_time} min
        <button onClick={() => setExpand(!expand)}>Expand</button>
      </p>

      {expand && (
        <div>
          <p>Prep Time: {recipe.prep_time} min</p>
          <p>Cook Time: {recipe.cook_time} min</p>
        </div>
      )}

      <h4>Nutrition</h4>
      <table>
        <tbody>
          {Object.entries(recipe.nutrients || {}).map(([key, value]) => (
            <tr key={key}>
              <td>{key}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Drawer;