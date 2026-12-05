/*
    Floatpie splash: the pixel mark over the boot splash's block loader.
    The same art as the plymouth theme, so the two boots look like one system.
*/
import QtQuick
import org.kde.kirigami as Kirigami

Rectangle {
    id: root
    color: "#161616"

    property int stage

    // Same colour set as the plymouth theme. One is picked per login, and the
    // mark walks through the stable while the session loads.
    readonly property var mascotColours: ["teal", "green", "red", "orange", "yellow", "lime", "cyan", "blue", "purple", "pink", "white", "gray", "rainbow", "lesbian", "trans", "bi", "pan", "nonbinary", "ace"]
    property int mascotIndex: Math.floor(Math.random() * mascotColours.length)
    readonly property string mascot: "images/logo-" + mascotColours[mascotIndex] + ".png"

    Timer {
        id: colourTimer
        interval: 900
        running: true
        repeat: true
        onTriggered: mascotIndex = (mascotIndex + 1) % mascotColours.length
    }

    onStageChanged: {
        if (stage == 2) {
            introAnimation.running = true;
        }
        if (stage == 5) {
            introAnimation.target = content;
            introAnimation.from = 1;
            introAnimation.to = 0;
            introAnimation.running = true;
        }
    }

    Item {
        id: content
        anchors.fill: parent
        opacity: 0

        Image {
            id: logo
            readonly property real size: Kirigami.Units.gridUnit * 7
            anchors.horizontalCenter: parent.horizontalCenter
            y: parent.height / 2 - size - Kirigami.Units.gridUnit * 2
            asynchronous: true
            source: mascot
            sourceSize.width: size
            sourceSize.height: size
        }

        Image {
            anchors.horizontalCenter: parent.horizontalCenter
            anchors.top: logo.bottom
            anchors.topMargin: Kirigami.Units.largeSpacing
            asynchronous: true
            source: "images/wordmark.png"
        }

        Row {
            id: blocks
            anchors.horizontalCenter: parent.horizontalCenter
            anchors.top: logo.bottom
            anchors.topMargin: Kirigami.Units.gridUnit * 4
            spacing: 4

            Repeater {
                model: 26
                Image {
                    required property int index
                    source: index < 8 ? "images/block.png" : "images/block-empty.png"
                    opacity: index < 8 ? 1 : 0.6
                }
            }
        }

        // A row of minis in the stable's colours, each on its own little bob,
        // so the splash reads as a parade rather than a static mark.
        Row {
            id: parade
            anchors.horizontalCenter: parent.horizontalCenter
            anchors.bottom: parent.bottom
            anchors.bottomMargin: Kirigami.Units.gridUnit * 2
            spacing: Kirigami.Units.smallSpacing

            Repeater {
                model: 9
                Image {
                    required property int index
                    source: "images/logo-" + mascotColours[index % mascotColours.length] + ".png"
                    sourceSize.width: 26
                    sourceSize.height: 26
                    asynchronous: true

                    SequentialAnimation on y {
                        loops: Animation.Infinite
                        PauseAnimation { duration: index * 80 }
                        NumberAnimation { to: -5; duration: 240; easing.type: Easing.InOutQuad }
                        NumberAnimation { to: 0; duration: 240; easing.type: Easing.InOutQuad }
                        PauseAnimation { duration: 640 }
                        NumberAnimation { to: 0; duration: 1 }
                    }
                }
            }
        }

        Timer {
            interval: 120
            running: true
            repeat: true
            onTriggered: {
                blockTimer.phase = (blockTimer.phase + 1) % 26;
                for (var i = 0; i < blocks.children.length; i++) {
                    var c = blocks.children[i];
                    if (c.hasOwnProperty("source")) {
                        c.source = (i === blockTimer.phase) ? "images/block.png" : "images/block-empty.png";
                    }
                }
            }
            property int phase: 8
        }
    }

    OpacityAnimator {
        id: introAnimation
        running: false
        target: content
        from: 0
        to: 1
        duration: Kirigami.Units.veryLongDuration * 2
        easing.type: Easing.InOutQuad
    }
}
