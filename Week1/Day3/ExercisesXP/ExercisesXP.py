# =============== Exercise 1 ===============
"""Exercise 1: Convert two lists into a dictionary."""

keys = ['Ten', 'Twenty', 'Thirty']
values = [10, 20, 30]

# zip pairs each key with the value at the same position
result = dict(zip(keys, values))
print(result)



# =============== Exercise 2 ===============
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



# =============== Exercise 3 ===============
"""Exercise 3: Zara - working with a nested dictionary."""
brand = {
    "name": "Zara",
    "creation_date": 1975,
    "creator_name": "Amancio Ortega Gaona",
    "type_of_clothes": ["men", "women", "children", "home"],
    "international_competitors": ["Gap", "H&M", "Benetton"],
    "number_stores": 7000,
    "major_color": {
        "France": ["blue"],
        "Spain": ["red"],
        "US": ["pink", "green"],
    },
}

# 1. Change number_stores to 2
brand["number_stores"] = 2

# 2. Describe Zara's clients
print(f"Zara's clients are: {', '.join(brand['type_of_clothes'])}.")

# 3. Add country_creation
brand["country_creation"] = "Spain"

# 4. If international_competitors exists, add "Desigual"
if "international_competitors" in brand:
    brand["international_competitors"].append("Desigual")

# 5. Delete creation_date
brand.pop("creation_date")

# 6. Last international competitor
print(brand["international_competitors"][-1])

# 7. Major colors in the US
print(brand["major_color"]["US"])

# 8. Number of keys
print(len(brand))

# 9. All keys
print(list(brand.keys()))

# Bonus
more_on_zara = {"creation_date": 1975, "number_stores": 10000}
brand.update(more_on_zara)
print(brand)


# =============== Exercise 4 ===============
# Exercise 4: Disney Characters
users = ["Mickey", "Minnie", "Donald", "Ariel", "Pluto"]

# 1. Characters -> indices
char_to_index = {}
for index, name in enumerate(users):
    char_to_index[name] = index
print(char_to_index)

# 2. Indices -> characters
index_to_char = {}
for index, name in enumerate(users):
    index_to_char[index] = name
print(index_to_char)

# 3. Sorted characters -> indices
sorted_to_index = {}
for index, name in enumerate(sorted(users)):
    sorted_to_index[name] = index
print(sorted_to_index)
