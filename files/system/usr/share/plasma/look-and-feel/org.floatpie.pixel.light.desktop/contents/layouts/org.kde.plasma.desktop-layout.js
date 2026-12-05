// Floatpie's default desktop: the standard Plasma panel, with the image's
// wallpaper plugin. The look is carried by the theme, not by a frozen layout,
// so a user can still move the panel and keep the pixel styling.
loadTemplate("org.kde.plasma.desktop.defaultPanel")

var desktopsArray = desktopsForActivity(currentActivity());
for (var j = 0; j < desktopsArray.length; j++) {
    desktopsArray[j].wallpaperPlugin = "org.kde.image";
}

// The panel clock is the one place the pixel font is unmistakable, so give it
// Silkscreen 14 bold by default. Every other font stays readable.
var allPanels = panels();
for (var i = 0; i < allPanels.length; ++i) {
    var widgets = allPanels[i].widgets();
    for (var k = 0; k < widgets.length; ++k) {
        if (widgets[k].type === "org.kde.plasma.digitalclock") {
            widgets[k].currentConfigGroup = ["General"];
            widgets[k].writeConfig("fontFamily", "Pixeloid Sans");
            widgets[k].writeConfig("fontSize", 14);
            widgets[k].writeConfig("fontWeight", 700);
            widgets[k].reloadConfig();
        }
    }
}
