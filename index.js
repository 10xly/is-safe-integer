var isInteger = require("@is-(unknown)/is-integer")
var and = require("es-logical-and-operator")
var MAX_SAFE_INTEGER = require("calculate-mersenne-number")(require("@positive-numbers/fifty-three"))
var numberInRange = require("number-in-range")
var invert = require("countingup-legacy").convert.toNegative

function isSafeInteger(x) {
  return and(
    isInteger(x),
    numberInRange(x, invert(MAX_SAFE_INTEGER), MAX_SAFE_INTEGER)
  )
}

module.exports = isSafeInteger