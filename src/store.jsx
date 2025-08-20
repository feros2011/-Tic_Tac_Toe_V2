import { legacy_createStore as createStore } from 'redux';
import gameReducer from './reducer.jsx';

export const store = createStore(gameReducer); 


store.getState()    
store.dispatch({ type: 'SET_CURRENT_PLAYER', payload: 'X' }); 

export default store;
