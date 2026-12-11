input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showNumber(input.soundLevel())
})
input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature())
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Heart)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.AB, function () {
    medidor = !(medidor)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(input.lightLevel())
})
let medidor = false
medidor = false
basic.forever(function () {
    if (medidor) {
        if (input.soundLevel() > 128) {
            basic.showIcon(IconNames.Angry)
        } else {
            basic.showIcon(IconNames.Happy)
        }
    }
})
