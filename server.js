const express = require('express');
const app= express();
const PORT = process.env.PORT||3000;
const path = require('path');
app.use(express.urlencoded({ extended: true }));
app.listen(PORT,()=> {
    console.log('Server running on port',PORT);
});

app.post('/login',(req, res) =>{
    console.log(req.body);
    res.send('Accepted');
});

app.get('/',(req,res)=> {
    res.sendFile(path.join(__dirname, 'index.html'));
});