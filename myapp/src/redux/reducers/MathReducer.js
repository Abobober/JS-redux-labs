import { types } from "../types";

const initialState = {
    inputValue: '',
    results: []
}

export default function mathReducer(state = initialState, action) {
    switch(action.type) {
        case types.INPUT_NUMBER:
            return { ...state, inputValue: action.payload }

        case types.ADD_NUMBER: {
            const value = Number(action.payload)
            if(state.results.length === 0) {
                return { ...state, results: [value], inputValue: '' }
            } else {
                const newResult = state.results[state.results.length - 1] + value
                return { ...state, results: [...state.results, newResult], inputValue: '' }
            }
        }

        case types.SUB_NUMBER: {
            const value = Number(action.payload)
            if(state.results.length === 0) {
                return { ...state, results: [value], inputValue: '' }
            } else {
                const newResult = state.results[state.results.length - 1] - value
                return { ...state, results: [...state.results, newResult], inputValue: '' }
            }
        }

        case types.MUL_NUMBER: {
            const value = Number(action.payload)
            if(state.results.length === 0) {
                return { ...state, results: [value], inputValue: '' }
            } else {
                const newResult = state.results[state.results.length - 1] * value
                return { ...state, results: [...state.results, newResult], inputValue: '' }
            }
        }

        case types.DIV_NUMBER: {
            const value = Number(action.payload)
            if(state.results.length === 0) {
                return { ...state, results: [value], inputValue: '' }
            } else {
                const newResult = state.results[state.results.length - 1] / value
                return { ...state, results: [...state.results, newResult], inputValue: '' }
            }
        }

        case types.CLEAR_NUMBERS:
            return { ...state, results: [], inputValue: '' }

        default:
            return state
    }
}
