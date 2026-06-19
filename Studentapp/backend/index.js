const express = require('express')
require('./connection')
const StuModel = require('./model/student')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.post('/add', async (req, res) => {
  await StuModel(req.body).save()
  res.send('Data Added')
})

app.get('/view', async (req, res) => {
  const data = await StuModel.find()
  res.send(data)
})

app.delete('/remove/:id', async (req, res) => {
  await StuModel.findByIdAndDelete(req.params.id)
  res.send('Data Deleted')
})

app.put('/edit/:id', async (req, res) => {
  await StuModel.findByIdAndUpdate(req.params.id, req.body)
  res.send('Data Updated')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})