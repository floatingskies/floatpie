# Floatpie desktop recipes.
#
# The pixel theme is pinned by immutable KConfig groups in /etc/xdg, so Plasma's
# Global Theme picker, `plasma-apply-lookandfeel` and System Settings all show
# it greyed out. That is the point, but it has to be reversible and it has two
# variants: these recipes switch between them, and unlock/restore the lock.
# vim: set ft=make :

# Show which theme files are locked, the variant, and where backups are
floatpie-theme-status:
    #!/usr/bin/bash
    set -euo pipefail
    for f in /etc/xdg/kdeglobals /etc/xdg/kwinrc /etc/xdg/plasmarc /etc/xdg/ksplashrc /etc/xdg/kcminputrc; do
        if [[ -e $f ]] && grep -q '\[\$i\]' "$f"; then
            variant="$(sed -n 's/^ColorScheme=//p' "$f" 2>/dev/null | head -n 1)"
            echo "locked:   $f${variant:+ ($variant)}"
        elif [[ -e /etc/xdg/floatpie-unlocked/${f##*/} ]]; then
            echo "unlocked: $f (backup in /etc/xdg/floatpie-unlocked)"
        else
            echo "absent:   $f"
        fi
    done

# Switch the locked theme to the light variant (log out and back in)
floatpie-theme-light:
    #!/usr/bin/bash
    set -euo pipefail
    echo "Floatpie: switching to the light pixel theme."
    for f in kdeglobals kwinrc plasmarc ksplashrc kcminputrc; do
        src="/usr/share/floatpie/theme-lock-light/$f"
        [[ -e $src ]] || { echo "missing $src" >&2; exit 1; }
        sudo install -Dm644 "$src" "/etc/xdg/$f"
    done
    echo "Done. Log out and back in to get the light theme."

# Switch the locked theme back to the dark variant (log out and back in)
floatpie-theme-dark:
    #!/usr/bin/bash
    set -euo pipefail
    echo "Floatpie: switching back to the dark pixel theme."
    for f in kdeglobals kwinrc plasmarc ksplashrc kcminputrc; do
        src="/usr/share/floatpie/theme-lock/$f"
        [[ -e $src ]] || { echo "missing $src" >&2; exit 1; }
        sudo install -Dm644 "$src" "/etc/xdg/$f"
    done
    echo "Done. Log out and back in to get the dark theme."

# Move the theme lock aside so Breeze (or anything else) can be applied
floatpie-theme-unlock:
    #!/usr/bin/bash
    set -euo pipefail
    echo "Floatpie: moving the locked KDE configuration aside."
    echo "Log out and back in, then pick whatever theme you like."
    sudo mkdir -p /etc/xdg/floatpie-unlocked
    for f in kdeglobals kwinrc plasmarc ksplashrc kcminputrc; do
        [[ -e /etc/xdg/$f ]] || continue
        sudo mv "/etc/xdg/$f" "/etc/xdg/floatpie-unlocked/$f"
    done
    echo "Done. 'ujust floatpie-theme-lock' puts the pixel theme back."

# Restore the locked pixel theme (whichever variant was last written)
floatpie-theme-lock:
    #!/usr/bin/bash
    set -euo pipefail
    echo "Floatpie: restoring the pixel theme lock."
    for f in kdeglobals kwinrc plasmarc ksplashrc kcminputrc; do
        src="/etc/xdg/floatpie-unlocked/$f"
        [[ -e $src ]] || continue
        sudo mv "$src" "/etc/xdg/$f"
    done
    sudo rmdir /etc/xdg/floatpie-unlocked 2>/dev/null || true
    echo "Done. Log out and back in."

# Apply the fast profile to this user: no animations, no blur, no file indexer
floatpie-performance:
    #!/usr/bin/bash
    set -euo pipefail
    /usr/libexec/floatpie/performance-profile.sh

# Remove the fast profile and go back to stock Plasma settings
floatpie-performance-reset:
    #!/usr/bin/bash
    set -euo pipefail
    /usr/libexec/floatpie/performance-profile.sh --reset
