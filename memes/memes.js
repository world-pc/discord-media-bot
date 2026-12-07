import { DatabaseSync } from 'node:sqlite'

const meme_db = new DatabaseSync('memes/memes.db');

function getMemeFilepath(label) {
    let query_str = `SELECT * FROM memes WHERE label='${label}'`;

    const query = meme_db.prepare(query_str);
    const path = query.all()[0].path;
    query.close();

    return path;
}

function postImage (path) {
}

export default { getMemeFilepath }
