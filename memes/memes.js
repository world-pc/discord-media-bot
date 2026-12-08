import { DatabaseSync } from 'node:sqlite'

const meme_db = new DatabaseSync('memes/memes.db');

function getMemeFilepath(label) {
    let query_str = `SELECT * FROM memes WHERE label='${label}'`;

    const query = meme_db.prepare(query_str);
    const path = query.all()[0].path;
    query.close();

    return path;
}

function getMemeList() {
    let query_str = `SELECT label FROM memes`;
    const query = meme_db.prepare(query_str);
    const labels = query.all();

    let ret_str = 'available memes: \n';
    for (const label of labels) {
        ret_str += '\u2003* '+label.label+'\n';
    }

    return ret_str;
}

function postImage (path) {
}

export default { getMemeFilepath, getMemeList }
