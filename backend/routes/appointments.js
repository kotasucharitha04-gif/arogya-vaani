const express = require('express');
const router = express.Router();
const db = require('../database/db');
router.get('/', (req,res)=>{ db.all('SELECT * FROM appointments', [], (e,rows)=>res.json(rows)); });
router.post('/', (req,res)=>{
  const {name,phone,doctor,date,time}=req.body;
  db.run('INSERT INTO appointments(name,phone,doctor,date,time) VALUES(?,?,?,?,?)',[name,phone,doctor,date,time], function(e){ res.json({id:this.lastID, message:'Appointment Booked!'}) });
});
module.exports = router;
