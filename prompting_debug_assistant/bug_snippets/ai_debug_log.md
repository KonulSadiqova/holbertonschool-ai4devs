## Bug 1 – bug1.py
**AI Diagnosis**: There are two syntax errors in the file: a missing colon (`:`) at the end of the `for price in prices` statement, and a missing closing parenthesis (`)`) at the end of `print(f"Total: ${final_sum:.2f}"`.
**Suggested Fix**: Add `:` after `for price in prices` and add `)` at the end of the final `print()` statement.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. The script now runs without syntax errors and prints the correct receipt total (`$6.70`).

## Bug 2 – bug2.py
**AI Diagnosis**: The loop `for i in range(start, length - 1):` has an off-by-one error. Because Python's `range()` excludes the stop index, stopping at `length - 1` drops the last element of the list.
**Suggested Fix**: Change `range(start, length - 1)` to `range(start, length)`.
**Alternative Fixes Tested**: Tested list slicing `items[-n:]` (works for `0 < n <= len(items)`, though the loop fix directly resolves the original bug).
**Result**: Fix works as expected. For `numbers = [10, 20, 30, 40, 50]` and `n = 3`, it now returns `[30, 40, 50]`.

## Bug 3 – bug3.js
**AI Diagnosis**: Inside `calculateAverage`, the loop executes `sum = scores[i];`, which overwrites `sum` on every iteration instead of accumulating the total. As a result, only the last score (`40`) is divided by `scores.length`.
**Suggested Fix**: Change `sum = scores[i];` to `sum += scores[i];`.
**Alternative Fixes Tested**: Tested using `scores.reduce((acc, val) => acc + val, 0)` (also produces the correct sum and average).
**Result**: Fix works as expected. For `[80, 90, 70, 40]`, the average is now `70.00` and status is `Passed`.

## Bug 4 – bug4.js
**AI Diagnosis**: In `formatUserProfile`, accessing `user.address.city.toUpperCase()` throws a `TypeError: Cannot read properties of null (reading 'city')` when a user object has `address: null`.
**Suggested Fix**: Use optional chaining and a fallback value: `const city = user.address?.city ? user.address.city.toUpperCase() : "UNKNOWN";`.
**Alternative Fixes Tested**: Tested an explicit `if (user.address && user.address.city)` check (also prevents the crash).
**Result**: Fix works as expected. Both users are processed without crashing, and the second user's location defaults to `"UNKNOWN"`.

## Bug 5 – bug5.c
**AI Diagnosis**: Two type/library issues occur: (1) `(part / total)` performs integer division in C, so `17 / 20` evaluates to `0` before being multiplied by `100`; (2) `printf("As integer display: %s\n", correct_answers);` uses the `%s` string format specifier for an `int`, causing undefined behavior/crash.
**Suggested Fix**: Cast to `float` before dividing (`((float)part / total) * 100.0f`) and change `%s` to `%d` in the `printf` call.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. The program compiles cleanly and prints `85.00%` and `17`.
