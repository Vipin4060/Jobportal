import express from 'express'
const Router=express.Router();
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { getCompany, getCompanyById, registerCompany, updateCompany } from '../controllers/company.controller.js';
import { singleUploads } from '../middlewares/multer.js';


Router.route("/register").post(isAuthenticated,registerCompany);
Router.route("/get").get(isAuthenticated,getCompany);
Router.route("/get/:id").get(isAuthenticated,getCompanyById);
Router.route("/update/:id").put(isAuthenticated,singleUploads,updateCompany);

export default Router;