import React from 'react';
import {  withRouter
  } from "react-router-dom";
import Grid from '@material-ui/core/Grid';
import { withStyles } from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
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
  
class PostForm extends React.Component {
    state = {
        formInputs:{
                username:'',
                title: '',
                category: '',       
                description: '',
                date:''
               
            },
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
                
               
                 <form style={{border:'1px solid',borderRadius: '5px',paddingBottom:'10px'}}>
                        
                        <TextField
                            required
                            label="User Name"
                            className={classes.textField}
                            type="text"
                            name="username"
                          
                            margin="normal"
                            
                            value={this.state.formInputs.username}
                            onChange={
                                  (event) => {
                                var form =this.state.formInputs;
                                form['username'] = event.target.value;
                                this.setState({ formInputs: form });
                              }
                            }
                        />
                        <br/>

                        <TextField
                            required
                            label="Title"
                            className={classes.textField}
                            type="text"
                            name="Title"
                          
                            margin="normal"
                            
                            value={this.state.formInputs.title}
                            onChange={
                                  (event) => {
                                var form =this.state.formInputs;
                                form['title'] = event.target.value;
                                this.setState({ formInputs: form });
                              }
                            }
                        />
                        <br/>

                        <TextField
                            required
                            label="Category"
                            className={classes.textField}
                            type="text"
                            name="Category"
                          
                            margin="normal"
                            
                            value={this.state.formInputs.category}
                            onChange={
                                  (event) => {
                                var form =this.state.formInputs;
                                form['category'] = event.target.value;
                                this.setState({ formInputs: form });
                              }
                            }
                        />
                        <br/>

                        <TextField
                            required
                            label="Description"
                            className={classes.textField}
                            type="text"
                            name="description"
                            multiline
                            rows="4"
                            margin="normal"
                            
                            value={this.state.formInputs.description}
                            onChange={
                                  (event) => {
                                var form =this.state.formInputs;
                                form['description'] = event.target.value;
                                this.setState({ formInputs: form });
                              }
                            }
                        />
                        <br/>

                    
                         <Button variant="contained" color="primary" style={{marginTop:10 ,marginLeft:10}} 
                        onClick={
                           ()=>{
                             this.handleClose();
                             
                             var formInputs=this.state.formInputs;
                             formInputs.date=new Date();

                             this.props.submitPost(formInputs);                             
                             setTimeout(()=>this.props.close(), 2000)
                           
                           }
                        }>
                        Create
                       </Button>

                        <Snackbar
                          open={this.state.open}
                          onClose={this.handleClose}
                          
                          ContentProps={{
                            'aria-describedby': 'message-id',
                          }}
                          message={<span id="message-id">New Post Created Successfully.</span>}
                        />

                       
                        
                       
                   </form>
               
     </Grid>
    );
 }
}

export default withRouter( withStyles(styles)(PostForm));