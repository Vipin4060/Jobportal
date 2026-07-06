import express from 'express'
const Router=express.Router();
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { getAdminJobs, getAllJobs, getJobById, PostJob } from '../controllers/job.controller.js';

Router.route("/post").post(isAuthenticated,PostJob);
Router.route("/get").get(isAuthenticated,getAllJobs);
Router.route("/getadminjobs").get(isAuthenticated,getAdminJobs);
Router.route("/get/:id").get(isAuthenticated,getJobById);
// Router.route("/get").get(getAllJobs);
// Router.route("/getadminjobs").get(getAdminJobs);
// Router.route("/get/:id").get(getJobById);
// Router.route("/post").post(isAuthenticated,PostJob);
// Router.route("/get").get(getAllJobs);
// Router.route("/getadminjobs").get(isAuthenticated,getAdminJobs);
// Router.route("/get/:id").get(getJobById);


export default Router;