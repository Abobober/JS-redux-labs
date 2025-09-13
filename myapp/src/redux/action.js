import { types } from "./types";

export function changeTitleAction() {
    return{
        type: types.CHANGE_TITLE
    }
}
export function withParamsAction(title){
    return {
        type : types.WITH_PARAMS,
        payload : title
    }
}

export function changeInputAction(value){
    return {
        type: types.INPUT_VALUE,
        payload : value
    }
}

export function addUserAction(name){
    return {
        type: types.ADD_USER,
        payload: name
    }
}

export function deleteUserAction(){
    return{
        type: types.DELETE_USER
    }
}





// LAB 2


export function changeNumberAction(value){
    return {
        type: types.INPUT_NUMBER,
        payload: value
    }
}

export function addNumberAction(value){
    return {
        type: types.ADD_NUMBER,
        payload: value
    }
}

export function subNumberAction(value){
    return {
        type: types.SUB_NUMBER,
        payload: value
    }
}

export function mulNumberAction(value){
    return {
        type: types.MUL_NUMBER,
        payload: value
    }
}

export function divNumberAction(value){
    return {
        type: types.DIV_NUMBER,
        payload: value
    }
}

export function clearNumbersAction(){
    return {
        type: types.CLEAR_NUMBERS
    }
}
