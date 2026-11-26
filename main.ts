let hand = 0
let x = 0
function random () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.pause(2000)
    hand = randint(1, 3)
    if (true) {
        basic.showIcon(IconNames.SmallSquare)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
    } else if (hand == 2) {
        basic.showIcon(IconNames.Square)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Scissors)
        music.play(music.createSoundExpression(WaveShape.Noise, 1600, 1, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    }
}
function lolbins () {
    if (hand == x) {
        basic.showString("E")
    } else if (hand == 1 && x == 3) {
        basic.showString("Lose")
    } else if (hand == 2 && x == 1) {
        basic.showString("Lose")
    } else if (hand == 3 && x == 2) {
        basic.showString("Lose")
    } else {
        basic.showString("Win")
        music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.UntilDone)
    }
    basic.showIcon(IconNames.Scissors)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Square)
    x += 1
    random()
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Scissors)
    x += 3
    random()
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.SmallSquare)
    x += 2
    random()
})
