---
title: "Electron: Why My srcdoc Iframe Scripts Never Ran, and the Fix"
description: "A srcdoc iframe inherits its parent page's Content Security Policy, even when it's sandboxed. Here is how to give it its own policy in Electron."
date: 2026-12-30
---

**Short version:** an iframe made with `srcdoc` inherits the Content Security Policy (CSP) of the page around it. If your app blocks inline scripts, the iframe's scripts are blocked too. To give the iframe its own policy, load it from its own URL. In Electron, you can do that with a custom protocol.

## The problem

[OpenCardboard](/opencardboard) lets an AI write small animations, such as titles and counters. That code can't be trusted, so it runs inside a sandboxed iframe:

```js
iframe.sandbox = "allow-scripts";
iframe.srcdoc = `<script>${runtime}</script>`;
```

The app sent the iframe a frame number and waited for it to reply with what to draw. No reply ever came. Every animated title timed out and nothing was drawn.

## The cause

The app's main page has a strict CSP, which is what you want. It doesn't allow inline scripts or `eval`.

`sandbox="allow-scripts"` looks like it should be enough for the iframe. It isn't, because these are two separate checks:

- **The sandbox** decides whether scripts may run at all.
- **The CSP** decides which scripts may run.

A `srcdoc` page has no response headers of its own, so it takes its parent's policy. The same goes for `blob:` URLs. Adding a CSP `<meta>` tag inside the iframe doesn't help, because it can only make the policy stricter.

## The wrong fix

You could add `'unsafe-inline'` and `'unsafe-eval'` to the main page's CSP. The titles would work, but you'd weaken the page that can talk to the rest of your app, just to help the one part you don't trust.

## The fix

Give the iframe a real URL, so it gets its own policy. First, register a scheme before the app is ready:

```js
protocol.registerSchemesAsPrivileged([
  { scheme: "cbmotion", privileges: { standard: true, secure: true } },
]);
```

Then serve the sandbox page with its own CSP:

```js
protocol.handle("cbmotion", () =>
  new Response(SANDBOX_HTML, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy":
        "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'",
    },
  }),
);
```

Load it, keeping the sandbox:

```js
iframe.sandbox = "allow-scripts";
iframe.src = "cbmotion://sandbox/";
```

The main page needs only one change to its policy, which is permission to embed that address:

```text
frame-src cbmotion:
```

The untrusted page can now run its own code, but `default-src 'none'` stops it from fetching anything. The main page stays strict.

## Two things to watch for

**Your own header code may overwrite the new policy.** If you set the CSP for every response with `session.webRequest.onHeadersReceived`, skip the sandbox address there. Otherwise the strict policy goes straight back on.

**Check who sent each message.** A sandboxed iframe without `allow-same-origin` has the origin `"null"`, so comparing origins won't tell you much. Compare the window instead:

```js
window.addEventListener("message", (event) => {
  if (event.source !== iframe.contentWindow) return;
  // safe to handle
});
```

## Why it was easy to miss

The error only showed up as a timeout, a long way from the real cause. If a sandboxed iframe goes quiet, open the developer tools and look for a CSP message in the console before you debug your own code.

The full change is in [this commit](https://github.com/rakesh0x/OpenCardboard/commit/a55c5a3f42169a954663b19df34b5454b35b8c10).
