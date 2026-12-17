import { readFile, writeFile } from "fs/promises";

const DATA_RESOURCE = './Contacts.txt'

// funçãp que guarda a lista de contatos
export async function inserirContato(name: string):Promise<void> {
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


//função para pegar contatos
export async function getContacts(): Promise<string[]> {
  try {
    const data = await readFile(DATA_RESOURCE, { encoding: "utf8" });
    return data.split("\n").filter(Boolean);
  } catch {
    // Se o arquivo ainda não existir, devolve lista vazia
    return [];
  }
}


// função para excluir contato atraves do nome
export async function deleteContact(name: string): Promise<void> {
    const list = await getContacts();
    const updateList = list.filter((item) => item.toLowerCase() !== name.toLowerCase());

    await writeFile(DATA_RESOURCE, updateList.join('\n'));
}