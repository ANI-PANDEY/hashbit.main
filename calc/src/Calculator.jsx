import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState(null);

    const handleAddition = () => {
        setResult(parseFloat(num1) + parseFloat(num2));
    };

    const handleSubtraction = () => {
        setResult(parseFloat(num1) - parseFloat(num2));
    };

    const handleMultiplication = () => {
        setResult(parseFloat(num1) * parseFloat(num2));
    };

    const handleDivision = () => {
        if (parseFloat(num2) === 0) {
            setResult('Error: Cannot divide by zero');
        } else {
            setResult(parseFloat(num1) / parseFloat(num2));
        }
    };

    return (
        <div className="calculator-container">
            <h2>Simple Calculator</h2>
            <div className="input-fields">
                <input 
                    type="number" 
                    placeholder="Enter first number" 
                    value={num1} 
                    onChange={(e) => setNum1(e.target.value)} 
                />
                <input 
                    type="number" 
                    placeholder="Enter second number" 
                    value={num2} 
                    onChange={(e) => setNum2(e.target.value)} 
                />
            </div>
            <div className="button-group">
                <button onClick={handleAddition}>Add (+)</button>
                <button onClick={handleSubtraction}>Subtract (-)</button>
                <button onClick={handleMultiplication}>Multiply (*)</button>
                <button onClick={handleDivision}>Divide (/)</button>
            </div>
            {result !== null && (
                <div className="result-display">
                    <h3>Result: {result}</h3>
                </div>
            )}
        </div>
    );
};

export default Calculator;
