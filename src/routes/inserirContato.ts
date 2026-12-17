import express, { Router } from 'express'
import { readFile, writeFile } from 'fs/promises';

const router = Router();
const DATA_RESOURCE = './Contacts.txt'

// funçãp que guarda a lista de contatos
async function inserirContato(name: string) {
    let listName: string[] = []

    try {
        const data = await readFile('./Contacts.txt', {encoding: 'utf-8'});
        listName = data.split('\n').filter(Boolean);
    } catch (error) {
        console.log(error);
    }

    const updateList = [...listName, name];
    const listContact = updateList.join('\n')

    await writeFile(DATA_RESOURCE, listContact );
}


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