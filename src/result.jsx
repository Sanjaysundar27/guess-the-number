import React from "react";

export default function Result({ secret, term }) {

    let result = "";
    let color = "white"; // default color before any guess

    if (term) {
        if (isNaN(term)) {
            result = 'Enter the Valid Number';
            color = "red";
        } else if (Number(term) > secret) {
            result = "You Give the Higher Value";
            color = "red";
        } else if (Number(term) < secret) {
            result = "You Give the Lower Value";
            color = "red";
        } else {
            result = "You find the right answer";
            color = "green";
        }
    }

    return (
        <div>
            <h3 style={{ color: color }}>
                You Guessed :  {result}
            </h3>
        </div>
    );
}