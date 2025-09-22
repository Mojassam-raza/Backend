const express = require('express');

const router =  express.Router();
const Model = require('../models/productModel');

router.post('/add', (req, res) => {
    console.log(req.body);
        new Model(req.body).save()
            .then((result) => {
                res.status(200).json(result);
            }).catch((err) => {
                console.log(err);
                res.status(500).json(err);
            });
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