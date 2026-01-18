const express = require("express");
const cors = require("cors");
const db = require('./db'); // اتصال قاعدة البيانات
const fs = require('fs');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/form", (req, res) => {
  const User = models['User']; 
  res.json({
    title: "User Form",
    fields: User.formFields
  });
});


app.post("/api/submit", (req, res) => {
  console.log(req.body);
  res.json({ success: true });
});




const models = {};
const files = fs
  .readdirSync(path.join(__dirname, 'models'))
  .filter((f) => f.endsWith('.js') && f !== 'Model.js');

for (const file of files) {
  const model = require(`./models/${file}`);
  models[model.name] = model;
}


for (const model of Object.values(models)) {
  if (typeof model.associate === 'function') {
    model.associate(models);
  }
}


db.sync({ alter: true }) 
  .then(() => console.log('✅ جميع الجداول جاهزة في قاعدة البيانات!'))
  .catch((err) => console.error('❌ خطأ في إنشاء الجداول:', err));


for (const [name, model] of Object.entries(models)) {
  const routeName = name.toLowerCase();
  app.get(`/api/${routeName}`, async (req, res) => {
    const records = await model.model.findAll();
    res.json(records);
  });

  app.post(`/api/${routeName}`, async (req, res) => {
    const record = await model.model.create(req.body);
    res.json(record);
  });

  app.put(`/api/${routeName}/:id`, async (req, res) => {
    const record = await model.model.findByPk(req.params.id);
    if (!record) return res.status(404).send('Not found');
    await record.update(req.body);
    res.json(record);
  });

  app.delete(`/api/${routeName}/:id`, async (req, res) => {
    const record = await model.model.findByPk(req.params.id);
    if (!record) return res.status(404).send('Not found');
    await record.destroy();
    res.json({ message: 'Deleted successfully' });
  });
}

app.listen(5000, () => console.log("API running on http://localhost:5000"));
