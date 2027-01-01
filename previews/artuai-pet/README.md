# A-OS Pet

A desktop companion with offline commands and optional Wikipedia search, also packaged as the self-contained
`A-OS Pet.app` for the test dashboard. Build with
`node previews/artuai-pet/build.cjs` (Lucide required only at build time).
This trains the small intent classifier and embeds it with all 26 pet images.
The build also generates `public/aos-pet.js`, loaded by `public/a-os.html`.
The desktop extension loads Pixel Penguin artwork from local assets on demand;
the portable `.app` embeds all four original images for offline use.

Local desktop: http://127.0.0.1:5019/a-os.html?pet-preview=1
Standalone preview: http://127.0.0.1:5019/a-os-pet
The old `/artuai` route remains an alias. Use the security-check preview server.

First launch asks only for a name and pet. Left-drag moves the pet; right-click
or Shift+F10 opens exactly five actions: Follow pointer, Tell a joke, Choose pet,
Edit, and Nap/Wake. Touch supports dragging and long-press. Arrow keys move the
focused pet. Edit includes Classic/Smooth movement, names, size, speed,
accent, animation and voice toggles, and a custom raster image (up to 1 MB).
The default artwork is 50 by 50 pixels, with a minimum 44px-wide transparent
pointer/touch target for smaller custom sizes. Previous A-OS Pet preferences
migrate once to `aos-pet-v4`, setting their artwork size to 50px and preserving the pet,
name, voice, animation and other settings. Edit can still enlarge it.

## A-OS AI Mini 1.0

`train.cjs` fits a TF-IDF nearest-centroid classifier from 171 labeled examples
in `training.json` across 24 intents. `ai.js` uses those learned weights at
runtime, with score and margin thresholds for unknown requests. Responses use
local templates and six source-linked facts, not a generative language model.
No files, commands or external apps are executed by the model. It is not an
Alexa replacement and cannot answer arbitrary questions or report live data.
Facts are paraphrased from NASA, Smithsonian Ocean and USGS; source links
are included in `facts.json` and shown with each fact response.

Inference needs no network, API key, account, model download or microphone.
Spoken replies are opt-in using the browser's speech synthesis; availability
and whether a selected system voice is local depend on the browser/platform.
Nothing is trained on the user's messages. No chat history is saved.

## Pixel Penguin Commands

New installations default to Pixel Penguin; existing pet choices are preserved.
Choose Pixel Penguin in the pet picker to use the supplied idle JPG and sleep,
thinking and running GIFs. The artwork remains 50x50 unless resized in Edit.

- `say Hello Artur` or `repeat Hello` shows and speaks that text, even when
  automatic spoken replies are off. Unsupported/blocked speech shows a status.
- `run`, `run around`, or `start running` runs across the desktop until `stop`,
  sleep, following, dragging or disabling the pet. Reduced motion disables running.
- `sleep` and `wake up` switch sleep state. The moon and footprints buttons
  also toggle sleeping and running.
- `search Wikipedia for Saturn`, `Wikipedia Saturn`, or `search Saturn` uses
  Wikipedia's public API. The search button makes the next input a Wikipedia query.
  Results are short attributed excerpts with article links, not AI-generated answers.

Only the explicit search query goes to `https://en.wikipedia.org/w/api.php`,
without credentials or a referrer. Search needs internet access and the host's
Content Security Policy must allow that endpoint. The isolated security test
dashboard intentionally blocks external network access; it shows a connection
error there, while search works in the A-OS desktop and standalone pet preview.
Requests time out after 12 seconds. New commands, dismiss, disabling and hiding
the pet cancel pending requests; stale results never replace a newer reply.
GIFs use the idle JPG when animations are off, reduced motion is enabled, or
the page/pet is hidden. Existing uploaded custom GIFs retain their original behavior.

## Desktop Integration

Open A-OS Pet in the app menu or its desktop widget. The companion
lives in an isolated shadow DOM, directly on the A-OS desktop. Click the pet
to chat; drag it to reposition it. Disable pet stops motion and speech,
closes its panels, and persists the disabled state. Reopening preserves the
pet, preferences and last position. It hides while A-OS windows or the lock
screen cover the desktop. The taskbar and status-bar areas are reserved.

The first launch adds an A-OS Pet control widget at the bottom right. It uses
the normal widget move, resize, duplicate and remove controls. Removing it
does not disable the pet and survives reloads. Add it back in Desktop Widgets
Hub, or disable the pet using the power icon in its chat. There is no fixed
bottom-right pet button. Widget records use type `aos-pet-control` and contain
only geometry and title, not executable HTML or privileged iframe messages.

The standalone `.app` stays inside its own sandbox/window. It does not gain
permission to escape the test dashboard or overlay the native Windows desktop.
Blocked browser storage falls back to a session and is reported in the editor.
Existing ArtuAI files are not deleted.

## Checks

`node previews/artuai-pet/test-ai.cjs`
`node previews/artuai-pet/test.cjs`
`node previews/artuai-pet/test-desktop.cjs`

`node previews/artuai-pet/test-size-migration.cjs`
`node previews/artuai-pet/test-commands.cjs`

Tests cover intent classification/unknowns, desktop and mobile layout, sandbox
compatibility, dragging, 26 pets, settings, persistence, source-linked facts,
app-menu search, desktop-only visibility, disable/re-enable and animation control.

Graphics: existing A-OS Twemoji 14.0.2 assets, Twitter and contributors,
CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
Source: https://github.com/twitter/twemoji. Embedded without modification.
Lucide icons: ISC license, https://lucide.dev/license.
Attribution and license links are also included in the app's editor.
Pixel Penguin uses the four unmodified files supplied by the user; source URLs
are recorded in `public/assets/pets/pixel-penguin/README.md`.

The desktop `.app` is a web-app file, not a native Windows executable or a
macOS application bundle. Import it at `/testdash` to test it in isolation.
