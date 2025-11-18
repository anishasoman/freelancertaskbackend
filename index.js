// 1. Import json-server
const jsonServer = require('json-server');

// 2. Create server using json-server
const taskorganizerserver = jsonServer.create();

// 3. Router setup
const router = jsonServer.router('db.json');

// 4. Create default middleware
const middleware = jsonServer.defaults();

// 5. Use middleware and router
taskorganizerserver.use(middleware);
taskorganizerserver.use(router);

// 6. Define port (make sure the environment variable is first)
const port = process.env.PORT || 5000;

// 7. Start the server
taskorganizerserver.listen(port, () => {
  console.log(`Task organiser server running on port ${port}`);
});
