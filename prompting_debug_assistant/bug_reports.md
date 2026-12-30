## Bug Report – bug1.py
- **Summary**: Syntax errors preventing the script from executing.
- **Root Cause**: Missing colon (`:`) at the end of the `for price in prices` loop declaration and a missing closing parenthesis (`)`) in the final `print()` statement.
- **Resolution**: (AI suggestion) Added `:` after `for price in prices` and added `)` at the end of `print(f"Total: ${final_sum:.2f}")`. No manual edits were required.
- **Lesson Learned**: Always pay attention to basic syntax rules and IDE/linter warnings before running a script.

## Bug Report – bug2.py
- **Summary**: Off-by-one error when returning the last `n` items from a list.
- **Root Cause**: The loop `range(start, length - 1)` excluded the last element because Python's `range()` stop boundary is exclusive.
- **Resolution**: (AI suggestion) Changed `range(start, length - 1)` to `range(start, length)`. Verified manually against `[10, 20, 30, 40, 50]` with `n = 3`.
- **Lesson Learned**: Always double-check loop boundaries and remember that `range()` stops before the end index.

## Bug Report – bug3.js
- **Summary**: Incorrect average calculation in student score report.
- **Root Cause**: Inside the `for` loop, `sum = scores[i];` overwrote `sum` on every iteration instead of accumulating the total.
- **Resolution**: (AI suggestion) Changed `sum = scores[i];` to `sum += scores[i];`. Verified manually that the average for `[80, 90, 70, 40]` is `70.00`.
- **Lesson Learned**: When accumulating values in a loop, verify that compound assignment operators (`+=`) are used instead of plain assignment (`=`).

## Bug Report – bug4.js
- **Summary**: Runtime `TypeError` crash when a user object has a `null` address.
- **Root Cause**: Accessing `user.address.city.toUpperCase()` without checking whether `user.address` exists threw an exception when encountering `address: null`.
- **Resolution**: (AI suggestion + manual check) Applied optional chaining with a fallback value: `const city = user.address?.city ? user.address.city.toUpperCase() : "UNKNOWN";`. Tested with both valid and `null` addresses.
- **Lesson Learned**: Always handle `null` or `undefined` properties defensively when traversing nested objects in JavaScript.

## Bug Report – bug5.c
- **Summary**: Incorrect percentage output (`0.00%`) and invalid `printf` format specifier.
- **Root Cause**: Integer division `(part / total)` truncated `17 / 20` to `0` before multiplying by `100`, and `%s` was passed to `printf` for an `int` variable.
- **Resolution**: (AI suggestion) Cast `part` to `float` (`((float)part / total) * 100.0f`) and replaced `%s` with `%d` in the `printf` statement.
- **Lesson Learned**: Be explicit with type casting in C when performing division that requires a floating-point result, and always match `printf` format specifiers to variable types.
