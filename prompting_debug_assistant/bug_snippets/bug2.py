def get_last_n_items(items, n):
    result = []
    length = len(items)
    if n <= 0:
        return result
    
    # Start index calculation
    start = length - n
    for i in range(start, length - 1):
        result.append(items[i])
    return result

def main():
    numbers = [10, 20, 30, 40, 50]
    n = 3
    last_items = get_last_n_items(numbers, n)
    print(f"Original list: {numbers}")
    print(f"Expected last {n} items: [30, 40, 50]")
    print(f"Actual result: {last_items}")

main()
