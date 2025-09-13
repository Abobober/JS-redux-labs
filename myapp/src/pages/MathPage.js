import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
    changeNumberAction, 
    addNumberAction, 
    subNumberAction, 
    mulNumberAction, 
    divNumberAction, 
    clearNumbersAction 
} from "../redux/action";

function MathPage() {
    const { inputValue, results } = useSelector(state => state.mathReducer)
    
    const dispatch = useDispatch()

    const changeInput = (e) => {
        dispatch(changeNumberAction(e.target.value))
    }

    const add = () => dispatch(addNumberAction(inputValue))
    const sub = () => dispatch(subNumberAction(inputValue))
    const mul = () => dispatch(mulNumberAction(inputValue))
    const div = () => dispatch(divNumberAction(inputValue))
    const clear = () => dispatch(clearNumbersAction())

    return (
        <div>
            <h1>Math Calculator 3000 Pro Max ++</h1>
            <input 
                type="number" 
                value={inputValue} 
                onChange={changeInput} 
                placeholder="Enter number" 
            />

            <div>
                <button onClick={add}>Add</button>
                <button onClick={sub}>Subtract</button>
                <button onClick={mul}>Multiply</button>
                <button onClick={div}>Divide</button>
                <button onClick={clear}>Clear</button>
            </div>

            <ul>
                {results.map((num, idx) => (
                    <li key={idx}>{num}</li>
                ))}
            </ul>
        </div>
    )
}

export default MathPage;
