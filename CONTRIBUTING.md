# Contributing to bharat-utils 🙌

Thanks for helping! Most issues take **10–20 minutes**, and you don't need any experience with this codebase.

## 1. Pick an issue

Open the [good first issues](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22), choose one, and comment **"I'll take this"** so nobody else works on it at the same time.

## 2. Fork and clone

Click **Fork** at the top right of the repo, then run:

```bash
git clone https://github.com/<your-username>/bharat-utils.git
cd bharat-utils
npm install
git checkout -b my-feature
```

## 3. Write the code

Every unfinished function (🚧 in the README) already has a file in `src/` with a stub that throws `"not implemented"`. Replace the stub with your code.

**Copy the pattern from any finished function, for example:**

- `src/isValidPincode.ts`: the implementation
- `tests/isValidPincode.test.ts`: the tests

Rules:

- Only change the files listed in your issue (usually `src/<name>.ts` and a new `tests/<name>.test.ts`).
- **Don't edit `src/index.ts`.** Exports are already there.
- No new dependencies.
- Never use real PAN, Aadhaar or phone numbers in tests. Use dummy values.

## 4. Test

```bash
npm test            # run the tests
npm run typecheck   # check types
```

Both must pass.

## 5. Open a pull request

```bash
git add .
git commit -m "feat: add isValidPAN"
git push origin my-feature
```

On GitHub, click **Compare & pull request**. Write `Closes #<issue number>` in the description so the issue closes when your PR is merged.

## Can't use the terminal?

You can do it all in the browser. Open your fork, press the **`.`** key to open the web editor (github.dev), edit the files, commit to a new branch, then open a PR. CI will run the tests for you.

## Proposing a new helper

Got an idea for something Indian developers keep rewriting? [Open an issue](../../issues/new) describing:

- what the function does, with 3–4 input → output examples
- where the rules come from (an official source, if there is one)

Once a maintainer labels it `good first issue` or `help wanted`, anyone (including you) can pick it up.

## Commit message style

`feat: add <function>`, `test: ...`, `docs: ...`, `fix: ...`

## Releases

The package is published on npm as [`@yogeshwarans7/bharat-utils`](https://www.npmjs.com/package/@yogeshwarans7/bharat-utils). Maintainers publish new versions after merging; contributors don't need to do anything for releases.
