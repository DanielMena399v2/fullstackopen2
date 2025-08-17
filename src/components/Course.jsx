import React, { useState } from "react";
import Header from "./Header";
import Part from "./Parts";
import Total from "./Total";

const Course = ({ course }) => {
  return (
    <>
      {course.map(value => (
        <div key={value.id}>
          <Header course={value.name} />
          <Part parts={value.parts} />
          <Total course={value} />
        </div>
      ))}
    </>
  );
};

export default Course;
