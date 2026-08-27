// ==UserScript==
// @name         discord-ctrl-l-preventer
// @namespace    https://github.com/DrScarab/discord-ctrl-l-preventer
// @version      1.0.0
// @description  Prevents Discord from hijacking Ctrl+L and Ctrl+D so the browser keeps its default address bar and bookmark shortcuts.
// @author       DrScarab
// @license      MIT
// @match        https://discord.com/*
// @run-at       document-start
// @icon         https://www.google.com/s2/favicons?sz=64&domain=discord.com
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
