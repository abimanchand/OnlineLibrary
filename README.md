# CN5006 Week 10 – Online Library

Use local MongoDB on port 27017, Node.js 22.12 or newer, and npm. From this directory run `bash start.sh`. The launcher installs dependencies once in both folders and starts both servers. Open the Local URL printed by Vite. Stop with Control C. If needed, run npm ci in each package directory to reinstall dependencies.

For separate VS Code terminals, start the backend with `cd backend && npm ci && npm start`. From the project root in a second terminal use `cd frontend/bookapp && npm ci && npm run dev`. The default API port is 5000. If occupied use the launcher which selects another available port for both processes.

Database: AbhimanOnlineLibraryDB. Collection: BookCollection2. Saved books remain after restarting. This local lab app has no login. Use sample data only.

## Repeat the browser test

Add each row via Add a Book. The list loads after each save.

| Book Title | Book Authors | Book Topic | Format | Publication Year |
|---|---|---|---|---|
| Data in Practice | Asha Rai | Data Science | Hard Copy | 2018 |
| Learning React | Maya Shah | Programming | Electronic Copy | 2021 |
| Sample Book | David Singh | Engineering | Hard Copy | 2020 |

Edit Learning React and change 2021 to 2024. Save and check the list. Select Delete beside Sample Book and try Cancel. Check the record remains. Select Delete again and confirm only for the disposable sample. Refresh and check the other records remain.

## API

GET /allbooks retrieves the collection. GET /getbook/:id retrieves one book. POST /addbooks adds a record. POST /updatebook/:id edits the specified book. POST /deleteBook/:id deletes the specified book. The field formate follows the lab schema spelling.

The portfolio asks for a code link and a reflection including the planned number of coursework components. No publishing is performed by this app.
