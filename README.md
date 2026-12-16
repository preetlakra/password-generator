# 🔐 Password Generator

A clean, modern random password generator built with plain **HTML, CSS and JavaScript**, with no frameworks and no build step.

**Live demo:** https://preetlakra.github.io/password-generator/

## Features

- **Generates two passwords at once** with a single click
- **Click to copy:** click a password to copy it to your clipboard, with a "Copied!" tooltip
- **Dark / light mode toggle:** a sun/moon switch with smooth colour transitions (pure CSS, no JS needed)
- **Responsive:** works on desktop and mobile; the passwords stack on small screens
- **Accessible:** keyboard focus outlines and respect for the "reduce motion" setting

## Built with

| File         | Purpose                                              |
| ------------ | ---------------------------------------------------- |
| `index.html` | Page structure                                       |
| `styles.css` | Styling, theme colours (CSS variables) and animations |
| `index.js`   | Password generation and copy-to-clipboard logic      |

Fonts: [Karla](https://fonts.google.com/specimen/Karla) for the heading and [Inter](https://fonts.google.com/specimen/Inter) for the body text.

## Run it locally

No install needed:

```bash
git clone https://github.com/preetlakra/password-generator.git
cd password-generator
```

Then open `index.html` in your browser.

> Copy-to-clipboard needs a secure context. It works on the live site and from a local file, but not over plain `http://` on another device.

## How it works

1. Clicking **Generate passwords** picks random letters, numbers and symbols.
2. The two passwords are shown in the boxes below the button.
3. Clicking a box copies its password and briefly shows **Copied!**.
4. The toggle in the top-right corner switches between dark and light mode.

## Ideas for the future

- Password length slider
- Options to include or exclude symbols and numbers
- Password strength meter
- Remember the chosen theme with `localStorage`
