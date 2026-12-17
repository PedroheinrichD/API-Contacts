import express, { Router } from 'express'
import { readFile } from 'fs/promises';

const router = Router();
const DATA_RESOURCE = './Contacts.txt'

router.get('/', async (req, res) => {
    try {
        const data = await readFile(DATA_RESOURCE, { encoding: 'utf8' })
        const contacts = data.split('\n').filter(Boolean);
        res.status(200).json(contacts)
    } catch (error) {
        console.log(error);
    }
});

export default router;