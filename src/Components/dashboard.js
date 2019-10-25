import React from 'react'
import HeaderSidebar from './HeaderSidebar'
import {  withRouter
} from "react-router-dom";
import Dialog from './CreateDialogCard';
import Profile from './profileForm';
import PasswordForm from './passwordForm';
import PostForm from './postForm';
import BodyContent from './bodyContent';

import { connect } from 'react-redux';
import { createSelector } from 'reselect';
import {changePassword, createPost} from '../Redux/Actions/loginAction';


 class dashboard extends React.Component {
    state = {
        blogs: [],
        openProfileCard:false,
        openPasswordCard:false,
        openPostCard:false,
      
      };

      GoToHome=()=>{
         
          this.props.history.push('/')
        }
        handleProfileCard=()=>{

            this.setState({openProfileCard : !this.state.openProfileCard})

        }

        handlePasswordFormCard=()=>{

            this.setState({openPasswordCard : !this.state.openPasswordCard})

        }

        handlePostFormCard=()=>{

            this.setState({openPostCard : !this.state.openPostCard})

        }

        savePost=(formData)=>{
           
           //console.log(formData)
           this.props.createPost(formData)
        }

        ChangePassword = (password) =>{
            this.props.changePassword(password)
        }

    render() {
       return (
    
            <React.Fragment>
                    <HeaderSidebar 
                    GoToHomePage={this.GoToHome} 
                    ProfileCard={this.handleProfileCard} 
                    passwordFormCard={this.handlePasswordFormCard}
                    CreatePost={this.handlePostFormCard}
                  
                    />
                      <BodyContent />
                    
                    <Dialog
                     open={this.state.openProfileCard} 
                     handleClose={this.handleProfileCard}
                      form={<Profile Profile={{Email:this.props.LoginState.email, Password: this.props.LoginState.password}} />}
                      title={'Profile Info'}
                      description={"Let Google help apps determine location. This means sending anonymous location data to   Google, even when no apps are running"}
                       />

                     <Dialog
                     open={this.state.openPasswordCard} 
                     handleClose={this.handlePasswordFormCard}
                      form={<PasswordForm close={this.handlePasswordFormCard} changePassword={this.ChangePassword}/>}
                      title={'Change Password'}
                      description={'Please fill the following form to change your password. Once you done you cannot undo it.'}
                       />
                    
                    <Dialog
                     open={this.state.openPostCard} 
                     handleClose={this.handlePostFormCard}
                      form={<PostForm close={this.handlePostFormCard}   submitPost={this.savePost}/>}
                      title={'Create Post'}
                      description={'Please fill the following form to change create post. Once you done you cannot undo it.'}
                    
                       />

            </React.Fragment>
       )
   
    
}
}

const mapStateToProps = createSelector(
    state => state.LoginReducer,
    ( LoginReducer ) => ({
      LoginState:LoginReducer
    })
  )
  
  const mapActionsToProps = {
  
      changePassword,
      createPost

  
  }


export default connect(mapStateToProps, mapActionsToProps)( withRouter(dashboard) );