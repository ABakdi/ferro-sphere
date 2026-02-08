# GitHub Pages Deployment

To deploy your ferro-sphere to GitHub Pages:

## Option 1: Using the build script
```bash
npm run build:github
git add docs/
git commit -m "Add GitHub Pages build"
git push
```

## Option 2: Manual build
```bash
npm run build
cp -r dist/* docs/
touch docs/.nojekyll
git add docs/
git commit -m "Add GitHub Pages build"
git push
```

## GitHub Repository Settings
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under **Build and deployment**, select **Deploy from a branch**
5. Choose **main** branch and **/docs** folder
6. Click **Save**

Your site will be available at: `https://[username].github.io/ferro-sphere/`