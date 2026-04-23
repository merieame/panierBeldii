const express = require('express');
const app = express();
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const dotenv = require('dotenv');
dotenv.config()
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5001;
const connectDb = require('./config/connectDb');

app.get('/', (req, res) => {
  res.send('Hello from back end!');
});

app.use('/api/users', userRoutes);

app.get("/marwa", (req, res) =>{
  res.json('hello marwa')
})

const startServer = async () => {
  try {
    await connectDb();
    app.listen(port, () => {
    console.log('Server is running on port ' + port);
    });
  } catch (error) {
    console.error('Failed to start server because database connection failed.');
    process.exit(1);
  }
};

startServer();