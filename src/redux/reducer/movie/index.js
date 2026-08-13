import { ActionType } from "../../action/actionType"

export const initialState = {
    movies : [],
    movie : {}
}

const movieReducer = (state = initialState , {type , payload}) =>{
    switch(type) {
        case ActionType.FETCH_MOVIE :
            return {...initialState , movies : payload};

        case ActionType.SELECT_MOVIE:
            return {...initialState , movie : payload};

        default : return state
    }
}

export default movieReducer;
















// import { actionType } from "../../action/actionType"

// export const initialState = {
//     movies : [
//         {
//             name : 'code lab',
//             description : 'Lorem Ipsum is the industry standard for dummy or placeholder text, used by designers and developers to fill layouts before the final content is ready'
//         },
//         {
//             name : 'testing',
//             description : 'testing......'
//         }
//     ],
//     movie : {}
// }

// export const movieReducer = (state = initialState,{type , payload}) =>{
//     switch(type){
//         case actionType.FETCH_MOVIE :
//             return {...initialState , movies : payload};

//         case actionType.SELECTED_MOVIE :
//             return {...initialState , movie : payload};

//         default : return state
//     }
// }







// import { actionType } from "../../action/actionType"

// const initialState = {
//     movies : [] ,
//     movie : {}
// }

// export const reducerMovie = (state = initialState, {type , payload}) =>{
//     switch(type){
//         case actionType.FETCH_MOVIE :
//         return {...initialState , movies : payload};

//         case actionType.SELECTED_MOVIE :
//         return {...initialState , movie : payload};

//         default : return state
//     }
// }