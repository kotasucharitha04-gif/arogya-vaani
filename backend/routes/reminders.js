const express = require('express');
const router = express.Router();
const db = require('../database/db');
router.get('/', (req,res)=>{ db.all('SELECT * FROM reminders', [], (e,rows)=>res.json(rows)); });
router.post('/', (req,res)=>{
  const {tablet,time,dose}=req.body;
  db.run('INSERT INTO reminders(tablet,time,dose) VALUES(?,?,?)',[tablet,time,dose], function(e){ res.json({id:this.lastID, message:'Reminder Saved!'}) });
});
module.exports = router;
