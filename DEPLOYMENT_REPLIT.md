# Deploying Minatty Academy to Replit

Follow this guide to get your Online High School platform live.

## Prerequisites
- A **Replit** account.
- A **MongoDB Atlas** account (Free Tier is fine) for the database.

---

## Step 1: Set up the Database (MongoDB Atlas)
Since Replit doesn't host persistent databases natively, we'll use MongoDB Atlas.

1.  **Log in** to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  **Create a Cluster** (Select "Shared" > Free Tier).
3.  **Create a Database User**:
    -   Go to "Database Access".
    -   Add New Database User (e.g., `admin`).
    -   **Important**: Remember the password.
4.  **Allow Network Access**:
    -   Go to "Network Access".
    -   Add IP Address -> Select **"Allow Access from Anywhere"** (`0.0.0.0/0`).
    -   *Note: This is required because Replit's IP changes.*
5.  **Get Connection String**:
    -   Go to "Database" -> Click "Connect" -> "Drivers".
    -   Copy the string (e.g., `mongodb+srv://admin:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority`).
    -   Replace `<password>` with your actual password.

---

## Step 2: Import Code to Replit
1.  **Create a Repl**:
    -   If using GitHub: Import the repository.
    -   If uploading manually: Create a generic "Node.js" Repl and upload all files from your desktop folder.
    -   **Important**: Ensure `server.js`, `package.json`, and `src/` are in the root of the Repl.

---

## Step 3: Configure Secrets (Environment Variables)
Replit uses a "Secrets" tab to store private keys securely.

1.  Open your Repl.
2.  Click usually on the **Tools** pane (left side) -> **Secrets** (Lock icon).
3.  Add the following secrets:
    *   **Key**: `MONGODB_URI`
    *   **Value**: (Paste your connection string from Step 1)
    
    *   **Key**: `JWT_SECRET`
    *   **Value**: (Type a long random string, e.g., `my_super_secure_secret_key_123`)

---

## Step 4: Run the Application
1.  Click the big green **Run** button at the top.
2.  Replit will detect `npm install` needs to run (or running it manually in the Shell/Console is good practice: `npm install`).
3.  The `.replit` file is configured to run `npm run dev`.
4.  Wait for the console to say: `> Ready on http://localhost:3000`.
5.  Performance Note: The first load might be slow as Next.js compiles pages.

---

## Step 5: (Optional) Production Deployment
If you want to use Replit **Deployments** (Autoscale/Reserved VM) instead of just the interactive Run button:

1.  Click the **Deploy** button (top right).
2.  **Build Command**: `npm run build`
3.  **Run Command**: `npm start`
4.  Deploy!

---

## Troubleshooting
-   **"MongoParseError"**: Check your specific password in the `MONGODB_URI`. If it has special characters like `@` or `:`, you may need to URL encode them.
-   **"Module not found"**: Run `npm install` in the Shell to ensure all dependencies are there.
-   **Slow Startup**: Next.js compiles on the fly in Dev mode (`npm run dev`). For faster startup, stop the Repl, run `npm run build` in the shell, and then change the run command to `npm start`.
