#!/usr/bin/bash
# Fails the build if the theme plymouthd is told to use is not the theme the
# image ships, which is how the boot splash silently goes back to Fedora's.
set -euo pipefail

conf=/etc/plymouth/plymouthd.conf
dir=/usr/share/plymouth/themes/floatpie

theme="$(sed -nE 's/^[[:space:]]*Theme[[:space:]]*=[[:space:]]*([^[:space:]]+).*$/\1/p' "$conf")"
[[ -n $theme ]] || { echo "verify-plymouth: $conf names no theme" >&2; exit 1; }
[[ -d /usr/share/plymouth/themes/$theme ]] || {
    echo "verify-plymouth: $conf says Theme=$theme, but there is no such theme" >&2
    exit 1
}

for f in floatpie.plymouth floatpie.script logo.png block.png block-empty.png bullet.png star.png; do
    [[ -f $dir/$f ]] || { echo "verify-plymouth: missing $dir/$f" >&2; exit 1; }
done
grep -qx 'ModuleName=script' "$dir/floatpie.plymouth" || {
    echo "verify-plymouth: the theme is not a script theme" >&2
    exit 1
}

# Every image the script loads has to be in the theme: a missing sprite is a
# black splash, not an error, at boot time.
missing=0
while read -r img; do
    [[ -f $dir/$img ]] || { echo "verify-plymouth: script loads missing $img" >&2; missing=1; }
done < <(sed -nE 's/.*Image\("([^"]+)"\).*/\1/p' "$dir/floatpie.script" | sort -u)
(( missing == 0 )) || exit 1

echo "verify-plymouth: $theme is complete"
