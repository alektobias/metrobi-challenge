# Metrobi Frontend Developer Challenge

This repository contains solutions for the Metrobi frontend developer technical assessment. The solutions are designed to be simple to run without complex build setups or excessive boilerplate.

## About

These are my solutions to the Metrobi frontend developer challenge. I've intentionally kept the setup minimal to make it easy for reviewers to run and test the code without dealing with build configurations or dependencies.

## How to Run

### TypeScript Files (.ts)

For TypeScript files, you can run them directly using `npx tsx`:

```bash
# Run any TypeScript file
npx tsx question_1.ts
npx tsx question_2.ts
npx tsx question_4.ts
npx tsx question_5.ts
npx tsx question_7.ts
```

No need to install anything globally - `npx` will handle it for you!

### HTML Files (.html)

For the HTML files containing React components, simply open them in your browser:

```bash
# Option 1: Direct open (macOS/Linux)
open question_3.html
open question_6.html

# Option 2: Use a local server for better experience
python3 -m http.server 8000
# Then visit http://localhost:8000 and click on the HTML files

# Option 3: Just double-click the files in your file explorer!
```

## Tech Stack

- **TypeScript**: For type-safe JavaScript solutions
- **React 18**: Using CDN for quick prototyping
- **Tailwind CSS**: For styling (via CDN)
- **Babel Standalone**: For in-browser JSX transformation

## Notes

- All TypeScript files include example test cases that run automatically
- React components are fully functional and interactive
- Solutions prioritize clarity and correctness over premature optimization
- Code is written to be readable and maintainable

---

*Solutions crafted by Alek Tobias for the Metrobi Frontend Developer Challenge*