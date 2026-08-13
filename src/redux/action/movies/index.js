import { ActionType } from "../actionType"

export const fetchMovie =(movies) =>{
    return {
        type : ActionType.FETCH_MOVIE ,
        payload : movies
    }
}

export const selectMovie = (movie) =>{
    return {
        type : ActionType.SELECT_MOVIE,
        payload : movie
    }
}

export const removeSelectMovie = (movie) =>{
    return {
        type : ActionType.REMOVE_SELECTED_MOVIE,
        payload : movie
    }
}













// import { actionType } from "../actionType"

// export const fetchMovie = (movies) =>{
//     return{
//         type : actionType.FETCH_MOVIE ,
//         payload : movies
//     }
// }

// export const selectedMovie = (movie) => {
//     return {
//         type : actionType.SELECTED_MOVIE ,
//         payload : movie
//     }
// }