import React from "react";

export default function Eyebrow({ number, children }) {
  return (
    <small className="eyebrow">
      <span aria-hidden="true">{number}</span>
      {children}
    </small>
  );
}
