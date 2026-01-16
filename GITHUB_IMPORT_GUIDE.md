
# Import from GitHub to Replit Flow

Since you explicitly want to use the **GitHub Import** feature, but **Git is not currently installed** on your system (the command `git` failed), you need to install it first.

## Phase 0: Install Git (Required)
1.  Download **Git for Windows**: [git-scm.com/download/win](https://git-scm.com/download/win)
2.  Run the installer. You can accept all default settings (just keep clicking "Next").
3.  Once installed, **restart your terminal** (or VS Code) to make the `git` command available.

## Phase 1: Push Local Code to GitHub
Once Git is installed, open your terminal in the project folder and run:

1.  **Initialize Repository**:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  **Create Repo on GitHub**:
    *   Log in to [github.com/new](https://github.com/new).
    *   Name it `minatty-academy`.
    *   Click **Create repository**.

3.  **Push Code**:
    *   Copy the commands shown by GitHub (under "…or push an existing repository from the command line").
    *   They will look like this (run them in your terminal):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/minatty-academy.git
    git branch -M main
    git push -u origin main
    ```

## Phase 2: Import to Replit
1.  Log in to **Replit**.
2.  Click **"+ Create"**.
3.  Select **"Import from GitHub"**.
4.  Connect your GitHub account and select `minatty-academy`.

## Phase 3: Secrets (Crucial)
Replit generally won't import your `.env` file for security. You must manually add your secrets in Replit:
1.  Go to **Tools** > **Secrets**.
2.  Add:
    *   `MONGODB_URI`: Your Atlas connection string.
    *   `JWT_SECRET`: Your random secret key.

## Alternative: Manual Upload (No Git Required)
If you cannot install Git right now, you can:
1.  Create a blank Node.js repl on Replit.
2.  Drag and drop the `minatty-academy` folder contents directly into the Replit file tree.
