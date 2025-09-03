// import express from 'express';      OR
const express = require('express');
// import UserRouter from '';          OR
const UserRouter = require('./routers/productRouter');

const product = express();
const PORT = 5000;

// middlewares
product.use('/product', UserRouter);

// Endpoint or rout
product.get('/', (req, res) => {
    res.send('response from express')
});

// Add
product.get('/add', (req, res) => {
    res.send('add response from express')
});

// Getall
product.get('/getall', (req, res) => {
    res.send('getall response from express')
});

// Delete
product.get('/delete', (req, res) => {
    res.send('delete response from express')
});

// getbyid
product.get('/getbyid', (req, res) => {
    res.send('getbyid response from express')
});

// update
product.get('/update', (req, res) => {
    res.send('update response from express')
});

product.listen(PORT, () => {
    console.log('server started');
});