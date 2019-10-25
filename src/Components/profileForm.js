import React from 'react';
import {  withRouter
  } from "react-router-dom";
import Grid from '@material-ui/core/Grid';
import { withStyles } from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
import IconButton from '@material-ui/core/IconButton';
import InputAdornment from '@material-ui/core/InputAdornment';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
const styles = theme => ({
    root: {
      flexGrow: 1,
     
    },
    paper: {
     
      color: theme.palette.text.secondary,
  
    },
    textField: {
        marginLeft: theme.spacing.unit,
        marginTop: theme.spacing.unit,
        marginRight: theme.spacing.unit,
        marginBottom: theme.spacing.unit,
        width:250,
      },
   
  });
  
class Profile extends React.Component {
    state = {
        email: 'wajidali@purelogics.net',
        password: '@wajidali1234',
       
        showPassword: true,
      };
    
    render() {
        const { classes } = this.props;
       return (
        <Grid container className={classes.root}  
         direction="row"
        justify="center"
        alignItems="center"
    
        >
                
               
                 <form>
                        
                        <TextField
                            disabled
                            label="Email"
                            className={classes.textField}
                            type="email"
                            name="email"
                            autoComplete="email"
                            margin="normal"
                            variant="outlined"
                            value={this.props.Profile.Email}
                            onChange={  (event) => {
                                
                                this.setState({ email: event.target.value });
                              }}
                        />
                        <br/>

                      <TextField
                        disabled
                        className={ classes.textField}
                        variant="outlined"
                        type={this.state.showPassword ? 'text' : 'password'}
                        label="Password"
                        value={this.props.Profile.Password}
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
                        
                       
                   </form>
               
     </Grid>
    );
 }
}

export default withRouter( withStyles(styles)(Profile));