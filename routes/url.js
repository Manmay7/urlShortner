const express =require('express');
const router=express.Router();
const {handleGenerateNewShortURL,handleAnalyticsRequest}=require('../controllers/url');
router.post('/',handleGenerateNewShortURL);
router.get('/analytics/:shortId',handleAnalyticsRequest)
module.exports=router;