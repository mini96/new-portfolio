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
| `PUBLIC_CONTACT_EMAIL` | The address shown in the contact section, and where the form sends people if the backend can't be reached. |
| `REACT_APP_BACKEND_URL` or `PUBLIC_BACKEND_URL` | Base URL of the API in `../backend`. The form posts to `/api/contact` there. |

With only the email set, the form opens the visitor's email app with the message filled in.
With neither set, the form is replaced by a link to LinkedIn.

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
