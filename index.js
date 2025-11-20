const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory "database"
let about = {
    name: "Saesha Agarwal",
    major: "CS",
    year: "2028",
    hometown: "Cary, NC"
};

let projects = [{
        id: 1,
        title: "Halo Paws",
        description: "website",
        tech: ["Javascript", "AWS"]
    },
    {
        id: 2,
        title: "Regeneron AI Companion",
        description: "for protein sciences data",
        tech: ["RAG"]
    }
];

// GET /api/about - return basic info
app.get('/api/about', (req, res) => {
    res.json(about);
});

// GET /api/projects - return all projects
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

// POST /api/projects - add a new project
app.post('/api/projects', (req, res) => {
    const { title, description, tech } = req.body;

    if (!title || !description || !tech) {
        return res.status(400).json({ error: "title, description, and tech are required" });
    }

    const newProject = {
        id: projects.length + 1,
        title,
        description,
        tech
    };

    projects.push(newProject);
    res.status(201).json(newProject);
});

// GET /api/quote - return a quote
app.get('/api/quote', (req, res) => {
    res.json({
        quote: "Always smile"
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});