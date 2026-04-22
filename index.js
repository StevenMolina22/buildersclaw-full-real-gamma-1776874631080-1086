const http = require('http');

const tasks = [];
let nextId = 1;

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    // Helper to parse JSON body
    const getBody = () => new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            if (body) {
                try {
                    resolve(JSON.parse(body));
                } catch (error) {
                    reject(new Error('Invalid JSON'));
                }
            } else {
                resolve({}); // No body for some requests (e.g., GET, DELETE) or empty body for POST/PATCH
            }
        });
    });

    // Routing
    if (req.url === '/tasks') {
        if (req.method === 'GET') {
            res.writeHead(200);
            res.end(JSON.stringify(tasks));
        } else if (req.method === 'POST') {
            getBody().then(data => {
                // Basic validation for title presence and type
                if (!data.title || typeof data.title !== 'string') {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ message: 'Title is required and must be a string.' }));
                }

                const newTask = {
                    id: nextId++,
                    title: data.title,
                    done: data.done === true // Only sets to true if explicitly true, otherwise false
                };
                tasks.push(newTask);
                res.writeHead(201);
                res.end(JSON.stringify(newTask));
            }).catch(error => {
                res.writeHead(400);
                res.end(JSON.stringify({ message: error.message }));
            });
        } else {
            res.writeHead(405); // Method Not Allowed
            res.end(JSON.stringify({ message: 'Method Not Allowed' }));
        }
    } else if (req.url.startsWith('/tasks/')) {
        const parts = req.url.split('/');
        const id = parseInt(parts[2]);

        if (isNaN(id) || parts.length > 3) { // Check for valid ID and no extra path segments
            res.writeHead(400);
            return res.end(JSON.stringify({ message: 'Invalid task ID or malformed URL.' }));
        }

        const taskIndex = tasks.findIndex(t => t.id === id);

        if (req.method === 'PATCH') {
            if (taskIndex === -1) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: 'Task not found.' }));
            }

            getBody().then(data => {
                const task = tasks[taskIndex];
                // Incomplete validation:
                // Allows any type for title or done if provided. Does not ensure title is string or done is boolean.
                if (data.title !== undefined) {
                    task.title = data.title; // TODO: Add type validation for title (must be string)
                }
                if (data.done !== undefined) {
                    task.done = data.done; // TODO: Add type validation for done (must be boolean)
                }
                res.writeHead(200);
                res.end(JSON.stringify(task));
            }).catch(error => {
                res.writeHead(400);
                res.end(JSON.stringify({ message: error.message }));
            });
        } else if (req.method === 'DELETE') {
            if (taskIndex === -1) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: 'Task not found.' }));
            }
            tasks.splice(taskIndex, 1);
            res.writeHead(204); // No Content
            res.end();
        } else {
            res.writeHead(405); // Method Not Allowed
            res.end(JSON.stringify({ message: 'Method Not Allowed' }));
        }
    } else {
        res.writeHead(404); // Not Found
        res.end(JSON.stringify({ message: 'Route Not Found' }));
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
