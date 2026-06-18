import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import enquiryRouter, { initEnquiryModel } from './routes/enquiry';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// simple request logger
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use('/api/enquiry', enquiryRouter);

// connect to mongo if URI is provided
const mongoUri = process.env.MONGO_URI;
if (mongoUri) {
  mongoose.connect(mongoUri)
    .then(() => {
      console.log('Connected to MongoDB');
      initEnquiryModel();
    })
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.log('No MONGO_URI set, running without database');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
