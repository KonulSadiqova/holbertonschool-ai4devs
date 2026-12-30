def calculate_total(prices):
    total = 0
    for price in prices:
        if price > 0:
            total += price
    return total

def print_receipt(items, prices):
    print("Receipt:")
    for i in range(len(items)):
        print(f"- {items[i]}: ${prices[i]:.2f}")
    final_sum = calculate_total(prices)
    print(f"Total: ${final_sum:.2f}")

shopping_items = ["Apple", "Bread", "Milk"]
shopping_prices = [1.50, 2.20, 3.00]
print_receipt(shopping_items, shopping_prices)
