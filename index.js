// initialization  
require('dotenv').config();
const express= require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model') // import model
const app= express();

const port= 3000;

//middleware must come before route

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello from Node js Updated');
});

app.post('/api/products', async (req,res) =>{
    
  // saving to db
  try{
      const product = await Product.create(req.body);
      res.status(200).json(product);

  }catch(error){
    res.status(500).json({message: error.message});
  }
})


mongoose.connect(`mongodb+srv://${process.env.USERNAME_DB}:${process.env.DB_PASSWORD}@cluster0.taqps80.mongodb.net/`)
 .then(() => {
   console.log('Connected To Database');
   app.listen(port, () => {
   console.log(`Server is listening on port ${port} updated`)
 });
 })
 .catch(() => {
   console.log('Connection Failed');
 });