import express, { Router } from 'express'

const router = Router();

router.get('/', (req, res) => {
    res.json({teste: 'testando 123'})
})


export default router