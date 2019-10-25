import React from 'react';
import {  withRouter
  } from "react-router-dom";
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import TextField from '@material-ui/core/TextField';
import IconButton from '@material-ui/core/IconButton';
import InputAdornment from '@material-ui/core/InputAdornment';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import Button from '@material-ui/core/Button';
import  Image from './login.jpg';
import { connect } from 'react-redux';
import { createSelector } from 'reselect';

import {loginAction} from '../Redux/Actions/loginAction';


const styles = theme => ({
    root: {
      flexGrow: 1,
    
      paddingTop:'0%',
      paddingBottom:75,
      backgroundImage: `url(${Image})`,
      backgroundRepeat:'no-repeat',
      backgroundSize:'cover'
    
    
    

    
     
    },
    paper: {
      marginTop:40,
      padding: 100,
      height: 300,
      width:250,
      color: theme.palette.text.secondary,
  
    },
    textField: {
        marginLeft: theme.spacing.unit,
        marginTop: theme.spacing.unit,
        marginRight: theme.spacing.unit,
        width:250,
      },
   
  });
  
class Login extends React.Component {
    state = {
        email: '',
        password: '',
       
        showPassword: false,
      };
    
    render() {
        const { classes } = this.props;

      
       return (
        <Grid container className={classes.root}  
         direction="row"
        justify="center"
        alignItems="center"
       
        >
                <Paper
                  className={classes.paper}
               
                >
               
                 <form>
                        <Typography variant='h4' align='center'>
                                 Sign In 
                        </Typography>
                        <br/>
                        <TextField
                            required
                            label="Email"
                            className={classes.textField}
                            type="email"
                            name="email"
                            autoComplete="email"
                            margin="normal"
                            variant="outlined"
                            value={this.state.email}
                            onChange={  (event) => {
                                
                                this.setState({ email: event.target.value });
                              }}
                        />

                      <TextField
                        required
                        className={ classes.textField}
                        variant="outlined"
                        type={this.state.showPassword ? 'text' : 'password'}
                        label="Password"
                        value={this.state.password}
                        onChange={  (event) => {
                                
                            this.setState({ password: event.target.value });
                          }}
                        InputProps={{
                            endAdornment: (
                            <InputAdornment position="end">
                                <IconButton
                                aria-label="Toggle password visibility"
                                onClick={  (event) => {
                                
                                    this.setState({ showPassword: !this.state.showPassword });
                                  }}
                                >
                                {this.state.showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            </InputAdornment>
                            ),
                        }}
                        />
                        <br/>
                        <Button variant="contained" color="primary" style={{marginTop:10 ,marginLeft:10}} 
                        onClick={
                            ()=>{
                                this.props.history.push('/Dashboard')

                                this.props.onLogin(this.state.email,this.state.password);
                            }
                        }>
                        Submit
                       </Button>
                   </form>
                </Paper>
     </Grid>
    );
 }
}

// const mapStateToProps = (state, props)=>({
//   LoginData: state.Login
// })

const mapStateToProps = createSelector(
  state => state.LoginReducer,
  ( LoginReducer ) => ({
    LoginState:LoginReducer
  })
)

const mapActionsToProps = {

    onLogin: loginAction

}

export default connect(mapStateToProps,mapActionsToProps)(withRouter( withStyles(styles)(Login)));


