import express, { Router } from 'express'
import { deleteContact } from '../services/contacts.js';

const router = Router();

router.delete('/', async (req, res) => {
    const { name } = req.query
   
    // Garante que 'name' existe e é uma string
    if (!name || typeof name !== 'string') {
        res.status(400).json({ error: "Precisa mandar um nome válido na query (?name=...)" });
        return;
    }

    try {
        await deleteContact(name);
        res.status(200).json({ contatoDeletado: name });
    } catch (error) {
        res.status(500).json({erro: "erro ao deletar o contato"});
    }
});


export default router;