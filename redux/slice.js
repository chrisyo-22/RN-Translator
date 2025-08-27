import { createSlice } from "@reduxjs/toolkit"
import defaultState from "./state";

const translateSlice = createSlice({
    name: "translate",
    initialState: defaultState,
    reducers: {
        changeLan: (state, action) => {
            state.curIndex = action.payload;
        },
        addHistory: (state, action) => {
            const arr = [...state.history];
            arr.unshift(action.payload);
            state.history = arr;
        },
        deleteHistory: (state) => {
            state.history = [];
        }
    }
});

export default translateSlice.reducer; //export reducer
export const { changeLan, addHistory, deleteHistory } = translateSlice.actions; //export all actions creater