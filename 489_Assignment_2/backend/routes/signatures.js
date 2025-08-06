var express = require('express');
 var router = express.Router();
 const Signature = require('../models/signature')
 
 router.get('/', async function(req, res, next) {
   try {
     const signatures = await Signature.findAll();
     res.json(signatures); // Return JSON instead of rendering a view
   } catch (error) {
     console.error('Error fetching signatures:', error);
     res.status(500).json({ error: 'An error occurred while fetching signatures.' });
   }
 });
 
 router.post('/create', async function(req, res, next) {
    const { name, email, city, state } = req.body;
    await Signature.create({ name, email, city, state });
    res.redirect('/');
});
 
 module.exports = router;