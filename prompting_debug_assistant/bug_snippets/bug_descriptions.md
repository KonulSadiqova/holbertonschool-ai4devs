## Bug 1 – bug1.py
**Intended Behavior**: Calculate the total sum of positive prices in a shopping list and print a formatted receipt.
**Issue Type**: Syntax error.
**Notes**: Missing colon after the `for` loop declaration and a missing closing parenthesis in the final `print()` statement.

## Bug 2 – bug2.py
**Intended Behavior**: Return the last `n` items from a given list.
**Issue Type**: Off-by-one / loop logic error.
**Notes**: The loop iterates up to `length - 1` instead of `length`, causing it to drop the last element of the list.

## Bug 3 – bug3.js
**Intended Behavior**: Calculate the average of a student's test scores and display whether they passed or failed.
**Issue Type**: Logical error.
**Notes**: Inside the loop, `sum` is overwritten on each iteration (`=`) instead of accumulating the values (`+=`), producing an incorrect average.

## Bug 4 – bug4.js
**Intended Behavior**: Format and print profile details (full name, uppercase city, and role) for a list of users.
**Issue Type**: Runtime exception.
**Notes**: Crashes with a `TypeError` when encountering a user whose `address` property is `null`.

## Bug 5 – bug5.c
**Intended Behavior**: Calculate and print the percentage score based on correct answers and total questions.
**Issue Type**: Misuse of data types and library functions.
**Notes**: Uses integer division (`part / total`), which truncates the result to 0, and passes an `int` to `printf` with a `%s` format specifier.
