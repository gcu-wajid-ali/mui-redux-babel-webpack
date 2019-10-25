import { applyMiddleware,createStore } from "redux";
import logger from 'redux-logger';
import thunk from 'redux-thunk';
import promise from 'redux-promise-middleware';

import { allReducers } from '../Reducers/allReducers'



export const store =   createStore(
    allReducers,
    applyMiddleware(logger,thunk,promise)
    )