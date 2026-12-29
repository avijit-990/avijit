# avijit.tech

My portfolio. GitHub Pages builds and publishes it on every push to `main`.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to dist/
```

## Updating it

- **Intro, goal, certificates, education, contact details, resume text:** `src/content.ts`
- **Projects:** `src/components/Projects.tsx`
- **Tech stack:** `src/App.tsx`
- **Moving background:** `src/components/ParticleNetwork.tsx`
- **Images:** `src/assets/`
- **Colours and fonts:** the top of `src/styles.css`
- **Resume PDF:** after a change, open `/#resume`, print to PDF (A4) and save it as `public/Avijit-Karmokar-Resume.pdf`

## The C program behind "Try it live"

`src/store/store.wasm` is `department_store.c` from my Department-Store-Management repository, unchanged, compiled to WebAssembly with Clang. `src/store/runner.ts` gives it a keyboard, a screen and a file to save to.
