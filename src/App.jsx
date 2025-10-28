import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setName, setNumber, increment, decrement } from "./features/CounterSlicer";

export default function App() {
  const dispatch = useDispatch();
  const { name, number } = useSelector((state) => state.user);

  const [tempName, setTempName] = useState("");
  const [tempNumber, setTempNumber] = useState("");

  const handleNameSubmit = () => {
    dispatch(setName(tempName));
    setTempName("");
  };

  const handleNumberSubmit = () => {
    dispatch(setNumber(tempNumber));
    setTempNumber("");
  };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        marginTop: "50px",
      }}
    >
     

      {/* Name Section */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter name"
          value={tempName}
          onChange={(e) => setTempName(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleNameSubmit}
          style={{
            padding: "10px 20px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Set Name
        </button>
      </div>

      {/* Number Section */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="number"
          placeholder="Enter number"
          value={tempNumber}
          onChange={(e) => setTempNumber(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleNumberSubmit}
          style={{
            padding: "10px 20px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Set Number
        </button>
      </div>

      {/* Display & Controls */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          borderRadius: "10px",
          width: "300px",
          textAlign: "center",
        }}
      >
          <p>
          <strong>Name:</strong> {name || "—"}
        </p>
        <p>
          <strong>Number:</strong> {number}
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
          <button
            onClick={() => dispatch(increment())}
            style={{
              background: "#007bff",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
             Increment
          </button>
          <button
            onClick={() => dispatch(decrement())}
            style={{
              background: "#007bff",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
             Decrement
          </button>
        </div>
      </div>
    </div>
  );
}
                     