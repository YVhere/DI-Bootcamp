"""Exercise 2: Cinemax - calculate ticket prices for a family."""


def get_price(age):
    """Return the ticket price for a given age."""
    if age < 3:
        return 0       # under 3: free
    elif 3 <= age <= 12:
        return 10      # 3 to 12 years old: $10
    else:
        return 15      # over 12: $15


def print_total(family):
    """Print what each member pays and the total cost."""
    total_cost = 0
    for name, age in family.items():
        price = get_price(age)
        print(f"{name.capitalize()} pays ${price}")
        total_cost += price
    print(f"Total cost: ${total_cost}")


# Main part
family = {"rick": 43, "beth": 13, "morty": 5, "summer": 8}
print_total(family)

# Bonus: build a new family from user input
bonus_family = {}
while True:
    name = input("Enter a family member's name (or press Enter to finish): ")
    if name == "":
        break
    age = int(input(f"Enter {name}'s age: "))
    bonus_family[name] = age

print_total(bonus_family)
