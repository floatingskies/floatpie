#!/usr/bin/bash
set -euo pipefail

# Applies the Floatpie wallpaper to a new user's Plasma session exactly once.
# configure-plasma.sh installs the autostart entry that calls this with the
# absolute path of the wallpaper; the marker stops it from ever resetting a
# wallpaper the user picked afterwards.
#
# Runs as the logging-in user, in the session, after plasmashell is up (the
# autostart entry asks for KDE's phase 2), so plasma-apply-wallpaperimage has
# something to talk to.

wallpaper="${1:?usage: $0 <absolute-path-to-wallpaper>}"
marker="$HOME/.config/floatpie-wallpaper.done"

[[ -e "$marker" ]] && exit 0
command -v plasma-apply-wallpaperimage >/dev/null 2>&1 || exit 0

# An unreadable file, or a session that is not ready yet, must not fail the
# login: the marker is only written on success, so the next login retries.
if plasma-apply-wallpaperimage "$wallpaper" >/dev/null 2>&1; then
    : >"$marker"
fi

# The lock screen reads its own config file, so point it at the same image.
# Written once, with the marker above; a lock wallpaper the user picks later
# is never touched again.
if command -v kwriteconfig6 >/dev/null 2>&1 && [[ ! -e "$HOME/.config/kscreenlockerrc" ]]; then
    mkdir -p "$HOME/.config"
    kwriteconfig6 --file kscreenlockerrc --group Greeter --key WallpaperPlugin org.kde.image
    kwriteconfig6 --file kscreenlockerrc --group Greeter --group Wallpaper --group org.kde.image --group General --key Image "file://$wallpaper"
fi
