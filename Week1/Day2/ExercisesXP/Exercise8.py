BASE_PRICE = 10
TOPPING_PRICE = 2.50

toppings = []

while True:
    topping = input("Enter a pizza topping (or 'quit' to finish): ").strip()

    if topping.lower() == "quit":
        break

    if topping == "":
        continue

    toppings.append(topping)
    print(f"Adding {topping} to your pizza.")

total_cost = BASE_PRICE + len(toppings) * TOPPING_PRICE

print("Your toppings:", ", ".join(toppings))
print(f"Total cost: ${total_cost:.2f}")