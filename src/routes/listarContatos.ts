import express, { Router } from 'express'
import { getContacts } from '../services/contacts.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const contacts = await getContacts()
        res.status(200).json(contacts)
    } catch (error) {
        res.status(500).json({ error: "Erro ao listar contatos" });
    }
});

export default router;