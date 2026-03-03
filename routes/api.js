import express from "express";

const router = express.Router();

router.use('/data', (req, res) => {
    console.info('/data')
    return res.status(200).json({data: "Hello World"});
});


export default router;