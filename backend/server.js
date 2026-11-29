const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database/db');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/reminders', require('./routes/reminders'));

app.get('/api/health', (req,res)=>res.json({status:'OK', app:'Arogya Vaani'}));
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', ()=>console.log(`Arogya Vaani running on port ${PORT}`));
