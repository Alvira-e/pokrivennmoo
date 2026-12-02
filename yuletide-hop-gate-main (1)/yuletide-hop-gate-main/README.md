# Yuletide Hop Gate

White background

Centered container (max width 500px)
 add somewhere like christmas special 🎄
Big headline: “Click Here To Continue   ”

Three stacked down arrows (simple CSS triangles or SVG)

A large BLACK button labeled “CONTINUE”

Rounded corners (12px)

White text

Bold

Hover/active shadow

Behavior:

When the button is clicked, redirect to this destination using an “open externally / new-tab style” escape method:

Base destination URL: YOURURLHERE.com

If Android user agent: convert the destination to an intent URL in this format:
intent://<hostname><pathname+search+hash>#Intent;scheme=https;end;

Else (iOS/others): convert the destination scheme to:
x-safari-https://... (and x-safari-http://... if http)

Then navigate with window.location.href = rewrittenUrl

Implementation details:

Use a function isAndroid() that checks /Android/i against navigator.userAgent

Use rewriteForEscape(url) that:

Parses with new URL(url)

Builds intent:// for Android

Replaces https:// with x-safari-https:// for non-Android

Button onClick calls handleContinue() which sets window.location.href

Constraints:

No external libraries required

Keep code clean and readable

Ensure everything is vertically centered and looks good on phones

Deliverable:

Provide the full page code (HTML/CSS/JS) in the Lovable project so it runs immediately.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b3ca33be-b983-4b9c-8fce-872fa6718ad3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
