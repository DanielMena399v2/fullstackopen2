import React, { useState } from "react";

const Total = ({ course }) => {
  const initialValue = 0;
  const sumArray = course.parts.reduce(
    (accumulator, currentValue) => accumulator + currentValue.exercises,
    initialValue
  );

  return (
    <>
      <h4>Total of {sumArray} exercises</h4>
    </>
  );
};

export default Total;
