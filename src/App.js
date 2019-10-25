import React from 'react';
import Login from './Components/Login';
import dashboard from './Components/dashboard';
import {
  BrowserRouter as Router,
  Route,
  Switch,
} from "react-router-dom";
import './index.css';

import { connect } from 'react-redux';
import {loginAction} from './Redux/Actions/loginAction';

class App extends React.Component {

 
  render() {  
  
     return (
      <Router>  
        <Switch> 
            <Route path="/" exact component={Login} />
            <Route path="/Dashboard" exact component={dashboard} />
        </Switch> 
      </Router>
  );
 }
};

const mapStateToProps = (state, props)=>({
  LoginData: state.Login
});

const mapActionsToProps = {
    onLogin: loginAction
};

export default connect(mapStateToProps, mapActionsToProps)(App);

