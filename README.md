# Blossom Nexus Website

I built this website to introduce Blossom Nexus, a client-side Minecraft Fabric mod for the BlossomCraft community. I wanted players to understand what Nexus offers before installing it, explore selected features through interactive previews, and find setup instructions and answers in one place.

For this submission, I am presenting the website. I am not distributing the Minecraft mod's Java source or a playable Minecraft client through this repository.

## What I included

| Page | What I present |
| --- | --- |
| Home | I introduce Nexus with a Modern settings preview, simulated cooldown HUD, Mining Mode examples, Cosmetics interface, and the latest published update. |
| Features | I provide separate previews for custom HUD displays, toast notifications, and the Emotes radial wheel. I also link to the HUD Builder guide. |
| Download | I explain the mod's installation requirements and release information. The current website has a disabled release-download button. |
| Changelog | I display published Nexus release notes and provide saved notes when the live request fails. |
| Documentation | I explain setup, settings, HUD Builder layers and live data, sharing, cloud backups, useful commands, and first-time-player FAQs. |
| Privacy | I explain local data, optional sharing, account verification, resource protection, and optional cloud backups, with links between policy sections. |

I keep the interactive Home and Features previews separate instead of repeating the same components on both pages. I describe the HUD Builder in the documentation without adding another interactive showcase.

## Tools I used

- I wrote the website with HTML5, CSS3, and JavaScript.
- I used Bootstrap 5.3.3 for the responsive layout and navigation.
- I used the existing Supabase public changelog service for published release notes.
- I worked in Visual Studio Code and used Live Server for local development.
- I use Git and GitHub to manage and share the website files.

## How I run the website locally

### What I need

I use a current web browser, Visual Studio Code, and the **Live Server** extension by Ritwick Dey. I also use Git when cloning the repository. I do not need Minecraft, Java, Node.js, npm, a database installation, or a build command to run this website.

I keep an internet connection available for Bootstrap's CDN files and the live changelog request. I include the showcase images locally, and I include saved release notes as a fallback. I do not consider this a fully offline website because Bootstrap is loaded from a CDN.

### My setup steps

1. I clone the repository in a terminal:

   ```bash
   git clone https://github.com/J-Dev7/BlossomNexus-website.git
   cd BlossomNexus-website
   ```

   If I download the repository as a ZIP instead, I extract it before continuing.

2. I open the folder containing `index.html` and `assets` in Visual Studio Code using **File → Open Folder**. If I extracted an archive with an extra outer folder, I open the inner website folder.

3. I open the Extensions panel, search for **Live Server**, and install the extension by Ritwick Dey if it is not already installed.

4. I right-click `index.html` in the Explorer and select **Open with Live Server**.

5. I use the local address opened by the extension. A typical address is `http://127.0.0.1:5500/index.html`, although the port can differ.

6. I leave Live Server running while reviewing the pages. I use the **Go Live** control in the VS Code status bar when I need to start it again.

### My alternative with Python

If I already have Python 3 installed, I can serve the same folder without the VS Code extension:

```bash
python -m http.server 8000
```

I run that command from the folder containing `index.html`, then open `http://localhost:8000/index.html`. If my system names Python 3 `python3`, I use `python3 -m http.server 8000` instead. I stop the server with **Ctrl+C**.

I use a local HTTP server instead of opening the HTML through a `file://` address so the scripts and network requests run in a normal website context.

## How I organize the repository

| Location | How I use it |
| --- | --- |
| `index.html` | I define the Home page. |
| `features.html` | I organize the separate feature showcases. |
| `download.html` | I provide installation and release information. |
| `changelog.html` | I provide the full published-update view. |
| `docs.html` | I maintain the player guide and FAQs. |
| `privacy.html` | I describe data practices and privacy controls. |
| `assets/css/` | I separate shared styling from page and showcase styling. |
| `assets/js/` | I keep page interactions, showcase logic, and changelog rendering together. |
| `assets/settings/` | I keep the selected settings-preview data and interface images. |
| `assets/showcase/` | I keep supporting showcase artwork. |
| `assets/previews/` | I keep flattened promotional previews and the included font license. |

## How I handle the changelog

I configure the existing public update feed in `assets/js/updates-data.js` and render it through `assets/js/updates.js`. I request published entries and show the newest one on Home, with the full list on Changelog.

I use a browser-safe publishable key for this read-only feed. I do not require an evaluator to create a Supabase project, sign in, configure environment variables, or supply private credentials. I keep secret keys and private cosmetic download routes out of the website.

If a live request fails, I display the included saved release notes with a notice. I do not present that fallback as confirmation of the latest release. The update request runs when the page opens and can refresh when the browser window regains focus, with a one-minute minimum between requests.

## How I demonstrate Nexus safely

I use sample activity for timers, notifications, and HUD values. I keep website selections separate from a player's Minecraft account, and I reset those preview choices when the page reloads. I do not unlock cosmetics, send messages, or perform game actions from the showcases.

I include flattened promotional images and still emote illustrations instead of the original cosmetic models, texture atlases, animation tracks, or complete cosmetic catalog. I understand that a public preview image can still be downloaded; I am keeping usable game resources out of the repository, rather than claiming that website images cannot be copied. I do not grant redistribution rights to third-party artwork through this project.

I used AI assistance to help implement the interactive Nexus showcase previews, as discussed during my project meeting.

## My review checklist

I use the following checks when reviewing a fresh local copy:

- I open each navigation link and confirm that its page loads.
- I try the settings categories, horizontal scrolling, and expanded preview on Home.
- I switch cooldown layouts, pause or replay the timers, and change Mining Mode examples.
- I browse the Cosmetics categories, check favorites and equipment states, and confirm that locked examples remain locked.
- I select HUD and toast examples on Features and try the Emotes wheel's selection and reset controls.
- I follow the Documentation link back to the Home settings preview.
- I open the documentation FAQs and follow the Privacy section links.
- I review Home and Changelog for either live notes or the labeled fallback.
- I resize the browser and check navigation, text wrapping, and showcase controls.

I have checked local links and fragment targets, unique HTML IDs, JavaScript syntax, and the separation of the website previews. I have not completed a full desktop and mobile browser review of the latest documentation revision, so I do not claim that every layout has been verified on every screen size.

## My current project boundaries

I am presenting a public information website with interactive demonstrations. I have not added website account registration, purchases, live cosmetic ownership changes, or a browser version of the HUD Builder. I describe the current Nexus features in the guide, but the selected settings preview is not a complete copy of every option in the latest mod.

I keep the release-download button disabled in this website version. I do not need a working mod download to demonstrate the website, and I do not treat the button as an installation link.

I plan to keep improving browser testing, accessibility checks, and the connection between the documentation and future Nexus releases.
