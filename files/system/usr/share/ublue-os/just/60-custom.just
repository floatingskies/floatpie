# Downstream recipes.
#
# Aurora's ujust runs `just` against /usr/share/ublue-os/just/00-entry.just,
# and 00-entry imports this one file if it exists and nothing else out of this
# directory. A recipe anywhere else here is never read: that is why the Floatpie
# recipes sat in 90-floatpie.just, appeared in no `ujust --list`, and could not
# be run at all. Keep the recipes where they are and import them from here.
import "/usr/share/ublue-os/just/90-floatpie.just"
