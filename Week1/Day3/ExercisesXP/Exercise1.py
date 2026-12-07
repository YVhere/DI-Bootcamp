#1
#keys = ['Ten', 'Twenty', 'Thirty']
#values = [10, 20, 30]

#result = dict(zip(keys, values))
#print(result)

#2
#family = {"rick": 43, 'beth': 13, 'morty': 5, 'summer': 8}

#total_cost = 0

#for name, age in family.items():
#    if age < 3:
#        price = 0
#    elif age <= 12:
#        price = 10
#    else:
#        price = 15
#    print(f"{name.capitalize()} pays ${price}")
#    total_cost += price

#print(f"Total cost: ${total_cost}")

#bonus part

#while True:
#    name = input("Enter a family member's name (or press Enter to finish): ")
#    if name == "":
#        break
#    age = int(input(f"Enter {name}'s age: "))
#    family[name] = age

#total_cost = 0

#for name, age in family.items():
#    if age < 3:
#        price = 0
#    elif age <= 12:
#        price = 10
#    else:
#        price = 15
#    print(f"{name.capitalize()} pays ${price}")
#    total_cost += price

#print(f"Total cost: ${total_cost}")


## Exercise 3: Zara
#brand = {
#    "name": "Zara",
#    "creation_date": 1975,
#    "creator_name": "Amancio Ortega Gaona",
#    "type_of_clothes": ["men", "women", "children", "home"],
#    "international_competitors": ["Gap", "H&M", "Benetton"],
#    "number_stores": 7000,
#    "major_color": {
#       "France": ["blue"],
#        "Spain": ["red"],
#        "US": ["pink", "green"],
#    },
#}

# . Change number_stores to 2
#brand["number_stores"] = 2

# . Describe Zara's clients
#print(f"Zara's clients are: {', '.join(brand['type_of_clothes'])}.")

# . Add country_creation
#brand["country_creation"] = "Spain"

# . If international_competitors exists, add "Desigual"
#if "international_competitors" in brand:
#    brand["international_competitors"].append("Desigual")

## . Delete creation_date
#brand.pop("creation_date")

## . Last international competitor
#print(brand["international_competitors"][-1])

## . Major colors in the US
#print(brand["major_color"]["US"])

## . Number of keys
#print(len(brand))

## . All keys
p#rint(list(brand.keys()))

# Bonus
#more_on_zara = {"creation_date": 1975, "number_stores": 7000}
#brand.update(more_on_zara)
#print(brand)


## Exercise 4: Disney Characters
#users = ["Mickey", "Minnie", "Donald", "Ariel", "Pluto"]

# . Characters -> indices
#char_to_index = {}
#for index, name in enumerate(users):
#    char_to_index[name] = index
#print(char_to_index)

# . Indices -> characters
#index_to_char = {}
#for index, name in enumerate(users):
#    index_to_char[index] = name
#print(index_to_char)

# . Sorted characters -> indices
#sorted_to_index = {}
#for index, name in enumerate(sorted(users)):
#    sorted_to_index[name] = index
#print(sorted_to_index)