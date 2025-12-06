const redux = require("redux")
const reduxLogger = require('redux-logger')

const createStore = redux.createStore
const combineReducers  = redux.combineReducers
const applyMiddleware = redux.applyMiddleware
const logger = reduxLogger.createLogger()



const initialValueCake = {
    numOfCake: 10
}

const initialValueIce = {
    numOfIceCream: 30
}

const Buy_Cake = "Buy-Cake"
const Buy_Ice = "Buy-Ice"

// action
const buyCake = ()=>{
   return {type: Buy_Cake} 
}

const buyIce = ()=>{
    return {type: Buy_Ice}
}

// reducer
const cakeReducer = (state = initialValueCake, action)=>{
    switch(action.type){
        case Buy_Cake: return {
            ...state,
            numOfCake: state.numOfCake - 1
        }

        default: return state
    }
}

const iceReducer = (state = initialValueIce, action)=>{
    switch(action.type){
        case Buy_Ice: return {
            ...state,
            numOfIceCream: state.numOfIceCream -1
        }

        default: return state
    }
}

const rootReducer = combineReducers({
    cake: cakeReducer,
    iceCream: iceReducer
})

const store = createStore(rootReducer, applyMiddleware(logger))
console.log(store.getState())
store.subscribe(()=> console.log('update', store.getState()))

store.dispatch(buyCake())
store.dispatch(buyIce())