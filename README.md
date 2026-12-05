<p align="center">
  <img src="files/branding/plymouth-watermark.png" width="360" alt="Floatpie">
</p>

<h1 align="center">Floatpie</h1>

<p align="center">
  A retrogaming KDE Plasma desktop. Pixel-art theme, emulators on first boot,
  Fedora Atomic underneath.
</p>

<p align="center">
  <a href="https://github.com/floatingskies/floatpie/releases">Download</a> ·
  <a href="https://floatingskies.github.io/floatpie/">Website</a> ·
  <a href="https://github.com/floatingskies/floatpie/issues">Issues</a>
</p>

## What it is

Floatpie is a thin overlay on [Aurora DX](https://github.com/ublue-os/aurora), built with [BlueBuild](https://blue-build.org).

## What's in it

- **A pixel desktop you can't accidentally lose.** Floatpie Plasma style, square window frames, Pixeloid fonts, Pixora and Pixelitos icons (no Breeze), light and dark variants.
- **A mascot in nineteen colours.** Green, red, blue, yellow, rainbow, pride flags, and more. They cycle on the boot splash and parade across the login screen.
- **Games ready on first boot.** RetroArch, EmulationStation-DE and RetroDECK, controller support, and `~/ROMs` waiting for you.
- **Quiet and quick.** No file indexer, no animations, no blur, and boot that doesn't wait for the network.

## Install

Switch an existing Fedora Atomic system:

```bash
sudo bootc switch ghcr.io/floatingskies/floatpie:latest --enforce-container-sigpolicy
systemctl reboot
```

Or grab the live ISO from [Releases](https://github.com/floatingskies/floatpie/releases).

## Channels

`latest` (daily) · `stable` (weekly) · `macbook` (2012–2017 Air). x86_64 only.

---

Unofficial project. Not affiliated with Universal Blue, KDE, or the Fedora Project.
MIT licensed, art credits in `/usr/share/doc/floatpie/CREDITS.md`.
