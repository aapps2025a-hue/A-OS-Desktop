# A-OS Server

Run the server on one trusted computer. Other computers only need a browser.

## Start

1. Extract the whole folder. Use Node.js 22 or later. The macOS launcher also checks for the Node runtime in ChatGPT Desktop.
2. On macOS open **Start A-OS Server.command**. On Windows open **Start A-OS Server.cmd**. You can also run `node server.mjs` from this folder on macOS, Windows or Linux.
3. Open [A-OS Server](http://127.0.0.1:8788/server.html) in Chrome or Edge, complete setup and click **Server** on the desktop. Drag the icon or the window title bar to move it. Click a minimized app’s icon to restore it. The Server edition uses SERVER.gif at startup and defaults to Wide classic and GradientIcon on fresh installs.
4. Keep the terminal open. Press Control+C there to stop the server. If a port is busy, stop the previous instance before starting another.

## Share a website

Edit HTML, CSS and JavaScript under **Server**, then **Save website**. Save before closing the window. The project is saved in site.json and replaces the previous saved site. Each save updates the shared page. Use **Export HTML** for a standalone index.html you can upload to your own static web host. Exported code runs as a normal website. Review it before publishing.

In **Server Hotspot**, choose **This computer only** and **Apply access** for local testing. To share, use a trusted Wi-Fi network or turn on the host computer’s Wi-Fi hotspot in system settings. Enable LAN and choose an access mode. Use the private network address shown on the host, never 127.0.0.1 on another PC. If prompted by the firewall, allow only trusted private networks.

- **Selected PCs** gives individual links to PCs you allow. The link appears in their A-OS Control window. Revoke a PC to invalidate its link.
- **Anyone with the link** creates a shared URL. Anyone who receives a valid link can use it on the network. Choosing Apply access again rotates links.
- **Offline** stops website access. Turning LAN off also ends pairing sessions.

The site and app previews run browser code with restricted network and storage access. Use inline content, data images or HTTPS images. Server-side languages and databases are outside this edition.

## Pair and customise

1. Enable LAN. On the other PC open the network URL shown in **A-OS Control** on the host, complete A-OS setup, then open **Settings → Apps → Turn on A-OS Server Control**. Close Settings and open **A-OS Control** on the desktop. Turn the setting off to disconnect and hide the icon. On the GitHub Pages version, enter the private IPv4 address of the server. If the browser blocks local requests from HTTPS, use the normal desktop URL shown by the server instead.
2. Generate a key on the host and enter it with a PC name on the other computer. A key works once for five minutes. Keep that tab open. The server sees the name and appearance preferences.
3. Choose **Edit PC** on the host. Pick appearance, a named app, or A-OS source. The source editor starts with the desktop HTML and lets you add CSS and JavaScript alongside the bundled files. Keep the head and body tags intact. Send the change for review.
4. The other computer can inspect, accept or decline. Applying appearance reloads the desktop, so save work first. Apps with matching names are replaced. Open or remove them in A-OS Control. **My A-OS** opens an editable edition in a separate tab with its own first-run setup. Allow pop-ups for the desktop if needed. Return to the original tab to keep using the standard desktop.

Pairing is per browser tab. Installed projects are stored in that browser at the desktop address. A server restart clears pairings and disables sharing. A changed network address may show a fresh browser profile. This edition does not remotely change the host operating system or the public A-OS installation.

## Bluetooth

On the host open **Bluetooth** and choose a compatible Bluetooth Low Energy accessory. Connect, disconnect, read battery level, or send and stop a mild alert on devices supporting Immediate Alert. Capabilities depend on the browser, platform and accessory. Use your system settings for audio routing, general pairing and Wi-Fi hotspot controls.

## Network boundary

Use only a trusted private network. Traffic uses unencrypted HTTP. Do not forward ports or expose the management service to the internet. Ports 8787, 8788, 8789 and 8790 serve the local console, desktop, custom edition and website respectively. Only the console runs solely on loopback. LAN access to the other services is gated by the app. A-OS may contact external services for existing desktop features. Install only trusted code and avoid entering sensitive data in customised desktops.
