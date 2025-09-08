const express = require('express');

const router =  express.Router();

router.post('/add', (req, res) => {
    console.log(req.body);
    res.send('add abhinav plz response for the  product');
});
router.get('/getall', (req, res) => {
    res.send('getall very good but not good  product');
});
router.get('/delete', (req, res) => {
    res.send('delete  nice  product');
});
router.get('/getbyid', (req, res) => {
    res.send('getbyid good  product');
});
router.get('/update', (req, res) => {
    res.send('update nice  product');
});

module.exports = router;