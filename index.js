import express from 'express';

const app = express();
const PORT = 5000;

// Endpoint or rout
app.get('/', (req, res) => {
    res.send('response from express')
});

// Add
app.get('/add', (req, res) => {
    res.send('add response from express')
});

// Getall
app.get('/getall', (req, res) => {
    res.send('getall response from express')
});

// Delete
app.get('/delete', (req, res) => {
    res.send('delete response from express')
});

app.listen(PORT, () => {
    console.log('server started');
});