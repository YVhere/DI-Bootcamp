###Exercise 1 

# Create a set with my favorite numbers
#my_fav_numbers = {7, 13, 21}
#print("My favorite numbers:", my_fav_numbers)

# Add two new numbers
#my_fav_numbers.add(42)
#my_fav_numbers.add(99)
#print("After adding two numbers:", my_fav_numbers)

# Remove the last number I added
#my_fav_numbers.remove(99)
#print("After removing the last added number:", my_fav_numbers)

# My friend's favorite numbers
#friend_fav_numbers = {3, 7, 10, 42}
#print("Friend's favorite numbers:", friend_fav_numbers)

# Concatenate both sets (union)
#our_fav_numbers = my_fav_numbers.union(friend_fav_numbers)
#print("Our favorite numbers:", our_fav_numbers)

###Exercise 2

#my_tuple = (1, 2, 3)
#print("Original tuple:", my_tuple)

# Try to add more integers to the tuple:
# my_tuple.append(4)
# AttributeError: 'tuple' object has no attribute 'append'

# my_tuple[0] = 10
# TypeError: 'tuple' object does not support item assignment

# Why? Tuples are immutable: once a tuple is created, it cannot be changed.
# We cannot add, remove or change its items.

# The only way: create a NEW tuple that contains the old items + the new ones
#new_tuple = my_tuple + (4, 5)
#print("New tuple:", new_tuple)
#print("Original tuple is still the same:", my_tuple)

####Exercise 3

#basket = ["Banana", "Apples", "Oranges", "Blueberries"]
#print("Start:", basket)

# Remove "Banana"
#basket.remove("Banana")
#print("After removing Banana:", basket)

# Remove "Blueberries"
#basket.remove("Blueberries")
#print("After removing Blueberries:", basket)

# Add "Kiwi" to the end
#basket.append("Kiwi")
#print("After adding Kiwi to the end:", basket)

# Add "Apples" to the beginning
#basket.insert(0, "Apples")
#print("After adding Apples to the beginning:", basket)

# Count how many times "Apples" appears
#apples_count = basket.count("Apples")
#print("Apples appear", apples_count, "times")

# Empty the list
#basket.clear()

# Print the final state
#print("Final basket:", basket)

###Exercise 4

# Recap:
# An integer (int) is a whole number without a decimal point: 2, 10, -5
# A float is a number with a decimal point: 1.5, 2.0, 3.14
# 2 is an int, but 2.0 is a float (same value, different type)

#numbers = []

#for i in range(3, 11):
#    value = i / 2
#    if value.is_integer():
#        value = int(value)
#    numbers.append(value)

#print(numbers)

# numbers = [int(i / 2) if i % 2 == 0 else i / 2 for i in range(3, 11)]


###Exercise 5

# 1. Print all numbers from 1 to 20, inclusive
#for number in range(1, 21):
#    print(number)

#print("---")

# 2. Print every number from 1 to 20 where the index is even
#numbers = list(range(1, 21))

#for index in range(len(numbers)):
#    if index % 2 == 0:
#        print(numbers[index])


###Exercise 6

#name = input("Enter your name:")

#while True:
#    if not name.isdigit() and len(name) >= 3:
#        print("thank you")
#        break
#    name = input("give the correct name:")


###Exercise 7

# Ask for favorite fruits and store them in a list
#fruits_input = input("Enter your favorite fruits, separated by spaces: ")
#favorite_fruits = fruits_input.lower().split()

# Ask for any fruit
#fruit = input("Enter the name of any fruit: ").strip().lower()

#if fruit in favorite_fruits:
#    print("You chose one of your favorite fruits! Enjoy!")
#else:
#    print("You chose a new fruit. I hope you enjoy it!")


###Exercise 8

#BASE_PRICE = 10
#TOPPING_PRICE = 2.50

#toppings = []

#while True:
#    topping = input("Enter a pizza topping (or 'quit' to finish): ").strip()

#    if topping.lower() == "quit":
#        break

#    if topping == "":
#        continue

#    toppings.append(topping)
#    print(f"Adding {topping} to your pizza.")

#total_cost = BASE_PRICE + len(toppings) * TOPPING_PRICE

#print("Your toppings:", ", ".join(toppings))
#print(f"Total cost: ${total_cost:.2f}")


###Exercise 9

# ===== Part 1: family tickets =====
#total_cost = 0

#while True:
#    age_input = input("Enter the age of a family member (or 'quit' to finish): ").strip()

#    if age_input.lower() == "quit":
#        break

#    age = int(age_input)

#    if age < 3:
#        price = 0
#    elif age <= 12:
#        price = 10
#    else:
#        price = 15

#    print(f"Ticket price for age {age}: ${price}")
#    total_cost = total_cost + price

#print(f"Total ticket cost: ${total_cost}")

#print("---")

# ===== Bonus: restricted movie (ages 16-21 only) =====
#group = []

#while True:
#    name = input("Enter a teenager's name (or 'quit' to finish): ").strip()
#    if name.lower() == "quit":
#        break
#    age = int(input(f"Enter {name}'s age: "))
#    group.append({"name": name, "age": age})

# Remove anyone who isn't allowed to watch
#attendees = []
#for person in group:
#    if 16 <= person["age"] <= 21:
#        attendees.append(person["name"])
#    else:
#        print(f"{person['name']} ({person['age']}) is not allowed to watch this movie.")

#print("Final list of attendees:", attendees)