const express = require('express');
const cors = require('cors'); 
const mongoose = require('mongoose'); 
require('dotenv').config();
const userRouter = require('./routes/api/usersRouter')
const postRouter = require('./routes/api/postRoutes')
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static('public'))

app.use('/api/users',userRouter)

app.use('/api/posts',postRouter)

app.use((err, req, res, next) => {
    const { status = 500, message = 'Server error' } = err;
    res.status(status).json({ message });
});

const {DB_HOST,PORT = 3000} = process.env

mongoose.connect(DB_HOST).then(() => {
    app.listen(PORT,() => {
        console.log("Database connection successful");
        console.log(`Server running on port: ${PORT}`);
    })
}).catch(error => {
    console.log("Database connection error:", error.message);
    process.exit(1);
})