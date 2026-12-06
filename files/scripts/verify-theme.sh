#!/usr/bin/bash
# Runs in the image build, after system-files copied the theme in.
#
# The theme is a pile of generated files with names the KDE config files point
# at, and nothing about the build notices when one of them is renamed: Plasma
# silently falls back to Breeze and the image boots looking like Aurora. These
# are the checks that turn that into a failed build instead.
set -euo pipefail

fail() {
    echo "verify-theme: $*" >&2
    exit 1
}

theme=/usr/share/plasma/desktoptheme/Floatpie
light_theme=/usr/share/plasma/desktoptheme/FloatpieLight
light_scheme=/usr/share/color-schemes/FloatpieLight.colors
light_aurorae=/usr/share/aurorae/themes/FloatpieLight
light_lookfeel=/usr/share/plasma/look-and-feel/org.floatpie.pixel.light.desktop
aurorae=/usr/share/aurorae/themes/Floatpie
lookfeel=/usr/share/plasma/look-and-feel/org.floatpie.pixel.desktop
icons=/usr/share/icons/Floatpie
cursors=/usr/share/icons/Floatpie-cursors
scheme=/usr/share/color-schemes/Floatpie.colors

for f in \
    "$scheme" \
    "$theme/metadata.json" \
    "$theme/colors" \
    "$theme/widgets/panel-background.svg" \
    "$theme/widgets/background.svg" \
    "$theme/dialogs/background.svg" \
    "$aurorae/decoration.svg" \
    "$aurorae/close.svg" \
    "$aurorae/Floatpierc" \
    "$lookfeel/contents/defaults" \
    "$lookfeel/contents/splash/Splash.qml" \
    "$lookfeel/contents/layouts/org.kde.plasma.desktop-layout.js" \
    "$icons/index.theme" \
    "$cursors/index.theme" \
    /usr/share/fonts/floatpie/pixeloid/PixeloidSans.ttf \
    /usr/share/fonts/floatpie/pixeloid/PixeloidSans-Bold.ttf \
    /usr/share/fonts/floatpie/pixeloid/PixeloidMono.ttf \
    /usr/share/plymouth/themes/floatpie/floatpie.plymouth \
    "$light_scheme" \
    "$light_theme/metadata.json" \
    "$light_theme/widgets/panel-background.svg" \
    "$light_aurorae/decoration.svg" \
    "$light_aurorae/close.svg" \
    "$light_aurorae/FloatpieLightrc" \
    "$light_lookfeel/contents/defaults" \
    /usr/share/floatpie/theme-lock-light/kdeglobals \
    /usr/share/floatpie/theme-lock-light/kwinrc \
    /usr/share/floatpie/theme-lock-light/plasmarc \
    /usr/share/floatpie/theme-lock-light/ksplashrc \
    /usr/share/floatpie/theme-lock-light/kcminputrc; do
    [[ -f $f ]] || fail "missing $f"
done

# Every metadata.json the theme ships has to parse: KPackage skips a theme with
# a broken one and shows the category empty.
for f in "$theme/metadata.json" "$aurorae/metadata.json" "$lookfeel/metadata.json" \
    "$light_theme/metadata.json" "$light_lookfeel/metadata.json"; do
    jq -e '.KPlugin.Id' "$f" >/dev/null || fail "$f does not parse or has no Id"
done

# The lock is what makes the theme the identity instead of a suggestion. A group
# without the [$i] suffix is a group a look-and-feel switch can overwrite.
for f in /etc/xdg/kdeglobals /etc/xdg/kwinrc /etc/xdg/plasmarc /etc/xdg/ksplashrc /etc/xdg/kcminputrc; do
    [[ -f $f ]] || fail "missing lock file $f"
    grep -q '\[\$i\]' "$f" || fail "$f has no immutable group"
done

grep -qx 'ColorScheme=Floatpie' /etc/xdg/kdeglobals || fail "kdeglobals does not lock the colour scheme"
grep -qx 'Theme=Floatpie' /etc/xdg/kdeglobals || fail "kdeglobals does not lock the icon theme"
grep -qx 'name=Floatpie' /etc/xdg/plasmarc || fail "plasmarc does not lock the Plasma style"
# Aurorae is reached through a prefix, not through the theme name. KWin only
# treats the id as an SVG theme when it starts with __aurorae__svg__ (that is
# what System Settings writes); a bare name is looked up as a QML decoration,
# the lookup fails, and KWin paints its built-in decoration without an error
# anyone would see. The image booted with rounded Breeze titlebars this way.
grep -qx 'library=org.kde.kwin.aurorae' /etc/xdg/kwinrc || fail "kwinrc does not load Aurorae"
grep -qx 'theme=__aurorae__svg__Floatpie' /etc/xdg/kwinrc || fail "kwinrc does not lock the Aurorae decoration"
grep -qx 'cursorTheme=Floatpie-cursors' /etc/xdg/kcminputrc || fail "kcminputrc does not lock the cursor"

# The light variant is a complete theme in its own right, and the ujust recipes
# copy these files over the locked ones verbatim.
grep -qx 'ColorScheme=FloatpieLight' /usr/share/floatpie/theme-lock-light/kdeglobals || fail "light lock has no colour scheme"
grep -qx 'name=FloatpieLight' /usr/share/floatpie/theme-lock-light/plasmarc || fail "light lock has no Plasma style"
grep -qx 'theme=__aurorae__svg__FloatpieLight' /usr/share/floatpie/theme-lock-light/kwinrc || fail "light lock has no Aurorae decoration"
grep -qx 'Theme=org.floatpie.pixel.light.desktop' /usr/share/floatpie/theme-lock-light/ksplashrc || fail "light lock has no splash"
grep -qx 'ColorScheme=FloatpieLight' "$light_scheme" || fail "light colour scheme is not self-consistent"

# Aurorae opens <dir>/<dir>rc and labels the entry from metadata.desktop. The
# light copy used to name itself Floatpie, so the picker listed the dark theme
# twice and the light variant was the second, identical, unusable entry.
for name in Floatpie FloatpieLight; do
    dir=/usr/share/aurorae/themes/$name
    [[ -f "$dir/${name}rc" ]] || fail "$name has no ${name}rc"
    grep -qx "X-KDE-PluginInfo-Name=$name" "$dir/metadata.desktop" || fail "$name metadata.desktop names another plugin"
done
grep -qx 'Name=Floatpie Light' /usr/share/aurorae/themes/FloatpieLight/metadata.desktop || fail "light decoration is labelled as the dark one"

# The look-and-feel packages write the same key when a user applies the global
# theme, so the prefix has to be here too or applying the theme puts the bare
# name back into kwinrc.
grep -qx 'theme=__aurorae__svg__Floatpie' "$lookfeel/contents/defaults" || fail "dark look-and-feel does not apply the Aurorae decoration"
grep -qx 'theme=__aurorae__svg__FloatpieLight' "$light_lookfeel/contents/defaults" || fail "light look-and-feel does not apply the Aurorae decoration"

# Icon theme coverage: the curated names have to exist, and the theme has to
# inherit Pixora, or the desktop quietly turns back into Breeze icons.
grep -q 'Inherits=pixora-accent' "$icons/index.theme" || fail "Floatpie does not inherit Pixora"
for f in apps/org.gnome.Nautilus apps/system-file-manager places/folder-documents actions/document-save; do
    [[ -e $icons/scalable/$f.svg || -e $icons/scalable/$f.png ]] || fail "missing curated icon $f"
done

# Breeze must not be reachable through the chain. Without this the panel and
# System Settings draw Breeze glyphs for every name Pixora and the drawn set do
# not cover, which is exactly what the image is not allowed to look like.
if grep -q 'breeze' "$icons/index.theme"; then
    fail "the icon theme inherits Breeze"
fi

# The names the panel applets and System Settings ask for, resolved through the
# same order the icon loader uses. A name that resolves nowhere is a Breeze icon
# in the tray on the next boot.
panel_icons='battery-100 battery-80 battery-40 battery-20 battery-charging battery-caution
network-wireless network-wireless-100 network-wired network-wired-disconnected
audio-volume-high audio-volume-low audio-volume-muted
bluetooth-active bluetooth-disabled notifications clipboard
media-playback-stop media-skip-forward media-skip-backward media-seek-forward media-eject media-record
arrow-up arrow-down arrow-left arrow-right dialog-ok dialog-close
view-list-details view-grid edit-select-all document-print usb drive-harddisk-solidstate
preferences-system preferences-desktop-theme preferences-desktop-sound preferences-desktop-display
input-keyboard input-mouse audio-card systemsettings kinfocenter kcalc
distributor-logo start-here'
for name in $panel_icons; do
    resolved=0
    for dir in "$icons" /usr/share/icons/pixora-accent /usr/share/icons/pixelitos-dark /usr/share/icons/pixora /usr/share/icons/hicolor; do
        compgen -G "$dir/*/*/$name.*" >/dev/null && resolved=1 && break
    done
    [[ $resolved -eq 1 ]] || fail "panel/config icon $name resolves nowhere"
done

# Fonts: Plasma resolves these by family name out of /usr/share/fonts. Refresh
# the cache first: the family name is what the theme's KConfig files ask for, so
# a cache that was built before the fonts landed would be a silent fallback to
# Noto instead of an error.
#
# The list is captured once and matched with a here-string. Piping fc-list into
# `grep -qx` reports the pipeline as 141 - grep exits on the first match, fc-list
# is killed by SIGPIPE - and `set -o pipefail` turns that into a failed check
# even when the font is right there in the list.
fc-cache -f /usr/share/fonts/floatpie >/dev/null 2>&1 || true
families="$(fc-list --format='%{family}\n' 2>/dev/null || true)"
for family in 'Pixeloid Sans' 'Pixeloid Mono'; do
    grep -qxF "$family" <<<"$families" && continue
    {
        echo "verify-theme: $family is not visible to fontconfig"
        ls -l /usr/share/fonts/floatpie/pixeloid 2>&1 | head -8
        fc-scan --format='%{file} => %{family}\n' /usr/share/fonts/floatpie/pixeloid/*.ttf 2>&1 | head -8
        echo "fontconfig families:"
        printf '%s\n' "$families" | sort -u | grep -i pixeloid || echo "(no Pixeloid family listed)"
    } >&2
    fail "$family is not visible to fontconfig"
done

echo "verify-theme: Floatpie theme intact"
