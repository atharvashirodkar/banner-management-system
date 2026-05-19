import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import bannerRoutes from './routes/banner.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success:true,
        message: 'Site banner API is running.'
    })
});

app.use('/api/banner', bannerRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});