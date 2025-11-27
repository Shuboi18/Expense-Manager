import React from "react";

function BodyCard(props) {
  return (
    <div>
      <div className="Card-struct">
        <h3>{props.expdata.title}</h3>
        <h4>{props.expdata.category}</h4>
        <h4>{props.expdata.amount}</h4>
        <h4>{props.expdata.date}</h4>
        <h4>{props.expdata.paymentMethod}</h4>
        <h4>{props.expdata.notes}</h4>
      </div>
    </div>
  );
}

export default BodyCard;
