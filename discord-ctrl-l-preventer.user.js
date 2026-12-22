// ==UserScript==
// @name         discord-ctrl-l-preventer
// @namespace    https://github.com/DrScarab/discord-ctrl-l-preventer
// @version      1.0.1
// @description  Stops Discord from hijacking Ctrl+L and Ctrl+D so the browser's address bar and bookmark shortcuts keep working.
// @author       DrScarab
// @license      LicenseRef-MITNC-1.0
// @match        https://discord.com/*
// @run-at       document-start
// @icon         https://discord.com/assets/favicon.ico
// @homepageURL  https://github.com/DrScarab/discord-ctrl-l-preventer
// @supportURL   https://github.com/DrScarab/discord-ctrl-l-preventer/issues
// @updateURL    https://raw.githubusercontent.com/DrScarab/discord-ctrl-l-preventer/main/discord-ctrl-l-preventer.user.js
// @downloadURL  https://raw.githubusercontent.com/DrScarab/discord-ctrl-l-preventer/main/discord-ctrl-l-preventer.user.js
// @grant        none
// ==/UserScript==

'use strict';

console.log('discord-ctrl-l-preventer: started')

document.addEventListener('keydown', forceDefault, { capture: true })

function forceDefault(ev) {
  if (ev.ctrlKey && (ev.key == 'l' || ev.key == 'd')) {
    console.log('discord-ctrl-l-preventer: kept Ctrl+' + ev.key.toUpperCase() + ' for the browser', ev.key)
    ev.stopImmediatePropagation()
  }
}
