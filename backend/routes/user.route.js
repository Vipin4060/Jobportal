import express from 'express'
import { register,login,updateProfile, logout} from '../controllers/user.controller.js';
const Router=express.Router();
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { singleUploads } from '../middlewares/multer.js';


Router.route("/register").post(singleUploads,register);
Router.route("/Login").post(login);
Router.route("/logout").get(logout)
Router.route("/profile/update").post(isAuthenticated,singleUploads,updateProfile);

export default Router;