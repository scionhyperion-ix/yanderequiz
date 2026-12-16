# Nexus Trivia

A static trivia website built with HTML, CSS, and vanilla JavaScript. It is designed for Visual Studio Code and GitHub Pages.

## Project structure

- `index.html` is the title screen and category selection page.
- `categories/general.html`, `categories/science.html`, `categories/geography.html`, `categories/history.html`, and `categories/technology.html` are separate category pages.
- `questions/general.js`, `questions/science.js`, `questions/geography.js`, `questions/history.js`, and `questions/technology.js` are independent question banks.
- `category.js` runs the quiz flow for each category page.
- `style.css` contains the shared dark futuristic design.
- `.nojekyll` keeps GitHub Pages from processing the project with Jekyll.

## Run locally

1. Extract the project ZIP.
2. Open the `nexus-trivia` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Choose a category, difficulty, question count, and timer setting.

No package installation, backend, database, login, or API key is needed.

## Add questions to a category

Open the matching file inside `questions`. Each question is an object with these fields:

- `category`: the matching category key such as `science` or `history`.
- `difficulty`: `easy`, `medium`, or `hard`.
- `type`: `multiple` or `truefalse`.
- `question`: the question text.
- `options`: an array of answer labels.
- `answer`: the zero-based index of the correct answer in `options`.
- `explanation`: the explanation shown after an answer is locked.

For true/false questions, use `options: ["True", "False"]` and set `answer` to `0` for True or `1` for False.

For every category, add more question objects inside that category's array. The page updates its available question count automatically. The question order and answer choices are randomized for each attempt.

## Add another category page

Create a new question bank file inside `questions`, copy one of the existing category pages inside `categories`, update the body `data-category` and `data-category-title` values, change the question-bank script path, and add a category card to `index.html`.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder into the repository root. Keep `index.html`, `style.css`, `category.js`, and the `categories` and `questions` folders at the root level.
3. Open the repository's **Settings** tab and select **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder, then save.
6. Open the published URL displayed in the Pages settings.

Anyone with the website link can play. There is no login system or online score storage; scores stay in the current browser session.
