family = {"rick": 43, 'beth': 13, 'morty': 5, 'summer': 8}

total_cost = 0

for name, age in family.items():
    if age < 3:
        price = 0
    elif age <= 12:
        price = 10
    else:
        price = 15
    print(f"{name.capitalize()} pays ${price}")
    total_cost += price

print(f"Total cost: ${total_cost}")

#bonus part

while True:
    name = input("Enter a family member's name (or press Enter to finish): ")
    if name == "":
        break
    age = int(input(f"Enter {name}'s age: "))
    family[name] = age

total_cost = 0

for name, age in family.items():
    if age < 3:
        price = 0
    elif age <= 12:
        price = 10
    else:
        price = 15
    print(f"{name.capitalize()} pays ${price}")
    total_cost += price

print(f"Total cost: ${total_cost}")