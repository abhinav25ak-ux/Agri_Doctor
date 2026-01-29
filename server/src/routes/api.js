const express = require('express');
const router = express.Router();
const multer = require('multer');
const aiService = require('../services/aiService');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Configure Multer for temp file uploads
const upload = multer({ dest: 'uploads/' });

router.post('/analyze', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const metadata = req.body; // cropType, growthStage, etc.

        // 1. Call AI Service
        const analysis = await aiService.analyzeCrop(req.file.path, metadata);

        // 2. Mock saving to DB (User needs to run prisma migrate first)
        // const saved = await prisma.diagnosis.create({
        //   data: {
        //     cropType: metadata.cropType,
        //     growthStage: metadata.growthStage,
        //     season: metadata.season,
        //     location: metadata.location,
        //     diseaseName: analysis.diseaseName,
        //     confidence: analysis.confidence,
        //     treatment: JSON.stringify(analysis.treatment)
        //   }
        // });

        res.json(analysis);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Analysis failed' });
    }
});

router.get('/history', async (req, res) => {
    // const history = await prisma.diagnosis.findMany({ orderBy: { createdAt: 'desc' } });
    res.json([]); // Return empty for now until DB is set up
});

module.exports = router;
