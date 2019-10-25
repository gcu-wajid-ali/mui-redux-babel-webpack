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
import Button from '@material-ui/core/Button';
import Snackbar from '@material-ui/core/Snackbar';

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
  
class PasswordForm extends React.Component {
    state = {
        email: '',
        password: '',
        showPassword: false,
        open:false
      };

      handleClose=()=>{
        this.setState({open:!this.state.open})
      }
    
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
                            required
                            label="Current Password"
                            className={classes.textField}
                            type="password"
                            name="email"
                            autoComplete="email"
                            margin="normal"
                            variant="outlined"
                            value={this.state.email}
                            onChange={  (event) => {
                                
                                this.setState({ email: event.target.value });
                              }}
                        />
                        <br/>

                      <TextField
                       required
                        className={ classes.textField}
                        variant="outlined"
                        type={this.state.showPassword ? 'text' : 'password'}
                        label="New Password"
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
                             this.handleClose();
                             this.props.changePassword(this.state.password);
                             setTimeout(()=>this.props.close(), 2000)
                           
                           }
                        }>
                        Confirm
                       </Button>

                        <Snackbar
                          open={this.state.open}
                          onClose={this.handleClose}
                          
                          ContentProps={{
                            'aria-describedby': 'message-id',
                          }}
                          message={<span id="message-id">New Password Successfully Saved.</span>}
                        />

                       
                        
                       
                   </form>
               
     </Grid>
    );
 }
}

export default withRouter( withStyles(styles)(PasswordForm));