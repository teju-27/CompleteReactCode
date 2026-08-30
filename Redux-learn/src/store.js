import {createStore} from "react-redux"

//initialState
const initialState = {
    user: {
        username: "teju",
        balance: 50000,
    },
};


//Action
export const addMoney = (amt) => ({
    type: "addMoney",
    payload: amt,
});

export const removeMoney = (amt) => ({
    type: "removeMoney",
    payload: amt,
}); 

// Reducer
function reducer(state = initialState, action) {
    switch (action.type) {
        case "AddMoney":
            return {
                user: {
                    username: state.user.username,
                    balance: state.user.balance + action.payload,
                },
            };
        case "removeMoney":
            return {
                user: {
                    username: state.user.username,
                    balance: state.user.balance + action.payload,
                },
            };
        default:
            return state;
        }
    }

    const store = createStore(reducer);
    export default store;
