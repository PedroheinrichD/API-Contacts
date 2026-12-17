import express, { Router } from 'express'
import { readFile, writeFile } from 'fs/promises';
import { inserirContato } from '../services/contacts.js';

const router = Router();

// rota
router.post("/", async (req, res) => {
    const { name } = req.body

    if(!name || name.length < 2){
        res.status(400).json({error: "Nome precisa ter pelo menos 2 caracteres."});
        return
    }
    
    await inserirContato(name)
    console.log("Nome de contato cadastrado: ", name);

    res.status(201).json({ contato: name });
});

export default router;