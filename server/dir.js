const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 2002;
// const ROOT = 'P:\\_Arca_BD_Portugal\\'
let ROOT = '.'
const _BD  = 'C:\\David\\BD'    // a minha bd

const server = http.createServer(async (req, res) => {

    const parsed = url.parse(req.url, true);
    const query = parsed.query;

//    if (parsed.pathname !== '/dir') {
//        res.writeHead(404, { 'Content-Type': 'application/json' });
//        res.end( JSON.stringify({ error: 'Invalid URL! url=' + req.url }));
//        return;
//    }

    let section = query.section || '';
    let subpath = query.path || '';

    if (!section) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing section' }));
        return;
    }

    section = query.section; // $_GET["arca"]
    if (section == undefined)
        section = 'BD'
    if (section == 'BD' )    ROOT = _BD

    const directory = path.join(ROOT, subpath);
    // res.writeHead(400, { 'Content-Type': 'application/json' });
    // res.write( 'path= ' + directory + '<br>' );
    // res.end();

    try {
        const entries = await fs.promises.readdir(directory, {
            withFileTypes: true
        });

        const dirs = [];
        const files = [];

        for (const entry of entries) {
            if (entry.isDirectory()) {
                dirs.push(entry.name);
            }
            else if (entry.isFile()) {
                files.push(entry.name);
            }
        }

        dirs.sort((a, b) => a.localeCompare(b));
        files.sort((a, b) => a.localeCompare(b));

        const result = {
            section: section,
            path: subpath,
            dirs: dirs,
            files: files
        };

        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*'
        });

        res.end(JSON.stringify(result, null, 2));

    } catch (err) {

        res.writeHead(404, {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*'
        });

        res.end(JSON.stringify({
            error: err.message
        }));
    }
});

server.listen(PORT, () => {
    console.log(`Servidor a funcionar em http://localhost:${PORT}`);
});
