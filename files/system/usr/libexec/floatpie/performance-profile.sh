#!/usr/bin/bash
# Floatpie fast profile, per user.
#
# The image already ships the static half of "make it fast": Baloo off, KWin's
# expensive effects off, no boot waits, and no animations in Plasma. This script
# exists for the rest of the story: a machine that was set up before that, or a
# user who wants the profile applied by hand, and the way back.
#
#   performance-profile.sh           apply: animations off, effects off, indexer off
#   performance-profile.sh --reset   remove the overrides, back to stock Plasma
#
# Everything is written with kwriteconfig6 into the user's own config files, so
# `--reset` can delete exactly the keys this script set and nothing else.
set -euo pipefail

mode="${1:-apply}"
marker="$HOME/.config/floatpie-performance.applied"

write() {
    kwriteconfig6 --file "$1" --group "$2" --key "$3" "$4"
}

drop() {
    kwriteconfig6 --file "$1" --group "$2" --key "$3" --delete
}

apply_profile() {
    # Animations: Plasma's own duration factor is the knob System Settings uses.
    write kdeglobals KDE AnimationDurationFactor 0

    # Effects: the ones that cost a frame on old GPUs and buy nothing on the
    # opaque pixel theme.
    for effect in blurEnabled contrastEnabled kwin4_effect_fadeEnabled \
        kwin4_effect_scaleEnabled kwin4_effect_glideEnabled \
        kwin4_effect_slideEnabled magiclampEnabled wobblywindowsEnabled \
        kwin4_effect_squashEnabled; do
        write kwinrc Plugins "$effect" false
    done

    # File indexer: the biggest single source of background disk I/O.
    write baloofilerc "Basic Settings" Indexing-Enabled false

    : >"$marker"
    echo "Floatpie: fast profile applied (animations, effects and file indexing off)."
    echo "Log out and back in for every change to take effect."
}

reset_profile() {
    drop kdeglobals KDE AnimationDurationFactor
    for effect in blurEnabled contrastEnabled kwin4_effect_fadeEnabled \
        kwin4_effect_scaleEnabled kwin4_effect_glideEnabled \
        kwin4_effect_slideEnabled magiclampEnabled wobblywindowsEnabled \
        kwin4_effect_squashEnabled; do
        drop kwinrc Plugins "$effect"
    done
    drop baloofilerc "Basic Settings" Indexing-Enabled
    rm -f "$marker"
    echo "Floatpie: fast profile removed; Plasma settings are back to their defaults."
    echo "Log out and back in for every change to take effect."
}

case "$mode" in
    --reset|reset) reset_profile ;;
    apply|"") apply_profile ;;
    *)
        echo "usage: $0 [--reset]" >&2
        exit 2
        ;;
esac
