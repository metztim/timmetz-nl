---
title: "AltTab fork"
description: "Fork of the macOS window switcher AltTab that groups windows by screen"
status: active
role: "Maintainer"
startDate: 2026-10-15
repo: "https://github.com/metztim/alt-tab-macos/tree/group-by-screen"
tags: ["macos", "tools", "open-source"]
sortOrder: 10
---

[AltTab](https://alt-tab.app) by Louis Pontoise brings Windows-style alt-tab window switching to macOS. I use it all day, and this fork changes how the switcher behaves with more than one screen.

The changes so far:

- Windows are grouped by screen. The windows on the screen you are working on come first, and a divider separates them from the windows on other screens.
- The windows on other screens fold into one stack tile, so the switcher stays short.
- Hovering a window selects it, so releasing the shortcut switches to it.
- Finder always comes first, and apps without a window stay out of the other screen's stack.

The design and nearly all of the code are still the original project's work. The fork has no releases: the [source](https://github.com/metztim/alt-tab-macos/tree/group-by-screen) is on GitHub for anyone who wants to build it.
