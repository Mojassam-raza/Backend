const express = require('express');

const router =  express.Router();
const Model = require('../models/userModel');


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
    Model.find()
    .then((result) =>{
        res.status(200).json(result);
    }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });
});

router.get('/getbycity/:city', (req, res) => {
    console.log(req.params.city);
    
    Model.findOne({city: req.params.city})
    .then((err) => {
        res.status(200).json(err);
    }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });
});

// email
router.get('/getbyEmail/:email', (req, res) => {
    console.log(req.params.email);

    Model.find({email: req.params.email})
    .then((err) => {
        res.status(200).json(err);
    }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });
});


router.get('/getbyId/:id', (req, res) => {
    console.log(req.params.id);

    Model.findById(req.params.id)
    .then((err) => {
        res.status(200).json(err);
    }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });
});


router.get('/delete', (req, res) => {
    res.send('delete response from  user');
});

router.get('/update', (req, res) => {
    res.send('update response from  user');
});

module.exports = router;