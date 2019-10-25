import React from 'react';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import Slide from '@material-ui/core/Slide';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';

function Transition(props) {
  return <Slide direction="down" {...props} />;
}

export default({open,handleClose,form,title,description})=>
<Dialog
 TransitionComponent={Transition}
open={open}
onClose={handleClose}
aria-labelledby="alert-dialog-title"
aria-describedby="alert-dialog-description"
>
      <DialogTitle id="alert-dialog-title" style={{paddingLeft:'230px'}}>{title}</DialogTitle>
      <IconButton aria-label="Close"
       style={{
        position: 'absolute',
        marginLeft:'550px'
     
       

      }} onClick={handleClose}>
                <CloseIcon />
      </IconButton>
      <DialogContent style={{  overflowY: 'hidden'}}>
        <DialogContentText id="alert-dialog-description" >
          {description}
        
        </DialogContentText>
    
      </DialogContent>
      <DialogActions style={{paddingBottom:'50px'}}>
      {form}
      
                      
      </DialogActions>
</Dialog>