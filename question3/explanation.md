# Explanation for Question 3

## Problems in the code:

- Filter logic is wrong, as it should be `balance.amount > 0` to `return true` rather than `balance.amount <= 0` as it requires a positive balance value
- Switch-case condition is unnecessary for the computer to run everytime
- Final value is in decimal number but not rounded off
- The sort method can be simplified
- Prices is not used as the hook dependency

## Changes that can be made:

- Change filter logic to `balance.amount > 0 returns true`
- Replace switch-case condition with a pre-defined enumerator and assigned the currency values to each of them in a priorityMap for better memory and performance
- Fixate final value to 2 decimal numbers with `value.toFixed(2)`
- Remove prices as a hook dependency
- Improve code organization
- Add blockchain as one of the WalletBalance property
- Simplify sort logic that can be used for an
