# ===== Part 1: family tickets =====
total_cost = 0

while True:
    age_input = input("Enter the age of a family member (or 'quit' to finish): ").strip()

    if age_input.lower() == "quit":
        break

    age = int(age_input)

    if age < 3:
        price = 0
    elif age <= 12:
        price = 10
    else:
        price = 15

    print(f"Ticket price for age {age}: ${price}")
    total_cost = total_cost + price

print(f"Total ticket cost: ${total_cost}")

print("---")

# ===== Bonus: restricted movie (ages 16-21 only) =====
group = []

while True:
    name = input("Enter a teenager's name (or 'quit' to finish): ").strip()
    if name.lower() == "quit":
        break
    age = int(input(f"Enter {name}'s age: "))
    group.append({"name": name, "age": age})

# Remove anyone who isn't allowed to watch
attendees = []
for person in group:
    if 16 <= person["age"] <= 21:
        attendees.append(person["name"])
    else:
        print(f"{person['name']} ({person['age']}) is not allowed to watch this movie.")

print("Final list of attendees:", attendees)