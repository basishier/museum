let personen = 0
input.onButtonPressed(Button.A, function () {
    personen += -1
})
input.onButtonPressed(Button.B, function () {
    personen += 1
})
basic.forever(function () {
    basic.showNumber(personen)
})
