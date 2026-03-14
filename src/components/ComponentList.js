import React from "react";

function ComponentList({ components, selected, onSelect }) {
  return (
    <div className="component-list">
      <h3>Components</h3>
      {components.map(item => (
        <div
          key={item.id}
          className={`component-item ${selected === item.id ? "active" : ""}`}
          onClick={() => onSelect(item.id)}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}

export default ComponentList;