import { combineReducers } from "redux";
import titleReducer from "./titleReducer";
import usersReducer from "./usersReducer";
import mathReducer from "./MathReducer";



export const rootReducer = combineReducers({
    titleReducer,
    usersReducer,
    mathReducer
})