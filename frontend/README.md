# Portfolio

A single static page built with [Astro](https://astro.build). The 3D scene is about 8 KB of
JavaScript written directly on WebGL2, with no 3D library.

    yarn install
    yarn start     # http://localhost:3000
    yarn build     # writes to build/

## Changing the content

All the words are in `src/data.js`.

## Settings

Set these in Vercel under Project Settings, Environment Variables, then redeploy.

| Name | What it does |
| --- | --- |
| `PUBLIC_CONTACT_EMAIL` | The address shown in the contact section, and where messages are delivered. |
| `RESEND_API_KEY` | Lets `api/contact.js` send email through [Resend](https://resend.com). Keep it secret. |
| `CONTACT_FROM` | Optional sender, such as `Portfolio <hello@your-domain>`, once a domain is verified in Resend. |

Without `CONTACT_FROM`, messages come from Resend's shared address, which only delivers to the
email the Resend account was opened with. That must match `PUBLIC_CONTACT_EMAIL`.

Without `PUBLIC_CONTACT_EMAIL`, the form is replaced by a link to LinkedIn. `yarn start` serves
the page only, so use `vercel dev` to run the form locally.

## Keeping the form safe

`api/contact.js` checks each message with [Vercel BotID](https://vercel.com/docs/botid), a hidden
field, the page it came from, a limit of 5 messages per visitor every 10 minutes, and length limits.
BotID needs OIDC to be on in the Vercel project (it is by default). If the check can't run, the
message still goes through and the function log says why.

The security headers are in `vercel.json`. `'unsafe-eval'` is there for BotID, whose script is served
by Vercel and changes over time. Scripts can still only come from this site.

## How the scene works

There are 4,096 blocks and one of them is orange. Each shape is a list of 4,096 positions, and
scrolling moves the blocks from one list to the next.

- `src/scene/formations.js` builds the shapes
- `src/scene/states.js` sets the camera and behaviour for each one
- `src/scene/timeline.js` maps scroll position to a shape, using `data-scene` attributes in the page
- `src/scene/shaders.js` moves, lights and shades the blocks on the GPU
- `src/scene/index.js` ties it together and lowers quality on slow devices

With reduced motion turned on, the shapes swap without animating. Without WebGL, the page still
reads normally on a plain background.
