const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 7852; 

let TARGET_DIR = '';

app.use(cors());
// JSON parser for the directory path payload
app.use(express.json());
app.use(express.static('public'));

async function buildDirectoryTree(dirPath, basePath = '') {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    const tree = [];
    
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        const relPath = path.join(basePath, entry.name);
        
        if (entry.isDirectory()) {
            const children = await buildDirectoryTree(fullPath, relPath);
            if (children.length > 0) {
                tree.push({ name: entry.name, type: 'directory', children });
            }
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.nfo')) {
            tree.push({ name: entry.name, type: 'file', path: relPath });
        }
    }
    
    tree.sort((a, b) => {
        if (a.type === b.type) return a.name.localeCompare(b.name);
        return a.type === 'directory' ? -1 : 1;
    });
    
    return tree;
}

app.post('/api/set-directory', (req, res) => {
    if (!req.body.path) return res.status(400).json({ error: 'No path provided' });
    TARGET_DIR = req.body.path;
    res.json({ success: true, target: TARGET_DIR });
});

app.get('/api/files', async (req, res) => {
    if (!TARGET_DIR) return res.status(400).json({ error: 'Target directory not set' });
    try {
        const tree = await buildDirectoryTree(TARGET_DIR);
        res.json(tree);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read directory tree' });
    }
});

app.get('/api/file', async (req, res) => {
    try {
        const filePath = path.join(TARGET_DIR, req.query.path);
        const data = await fs.readFile(filePath, 'utf8');
        res.send(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read file' });
    }
});

// Text parser applied specifically to the file saving route
app.post('/api/file', express.text({ type: '*/*' }), async (req, res) => {
    try {
        const filePath = path.join(TARGET_DIR, req.query.path);
        await fs.writeFile(filePath, req.body, 'utf8');
        res.send('File saved successfully');
    } catch (error) {
        res.status(500).json({ error: 'Failed to save file' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});