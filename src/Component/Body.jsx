import React from "react";
import BodyCard from "./BodyCard";
import { mockExpenses } from "./MockData";

function Body() {
  return (
    <div className="Body-container">
      <h3>Welcome to the Expense Manager App</h3>
      <div className="Card-container">
        {mockExpenses.map((DataforCard) => {return(
          <BodyCard expdata={DataforCard} />)
        })
        }
      </div>
    </div>
  );
}
export default Body;
