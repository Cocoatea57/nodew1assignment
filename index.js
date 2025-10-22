const express = require('express');
const router = express.Router()
const server = express()

server.use('/user', router)

router.get('/', (req,res)=>{
    res.send('welcome to  home page')
})

router.post('/register', (req,res)=>{
    res.send('register')
})

router.post('/login', (req,res)=>{
    res.send('welcome to  login page')
})

router.get('/profile', (req,res)=>{
    res.send('welcome to your profile page')
})

router.put('/user', (req,res)=>{
    res.send('edit page')
})


server.listen(3000, () => {
    console.log('server running on port 3000');
})