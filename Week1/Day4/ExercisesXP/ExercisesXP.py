# =============== Exercise 1 ===============
# Exercise 1: What Are You Learning?
def display_message():
    print("I am learning about functions in Python.")


display_message()


# =============== Exercise 2 ===============
# Exercise 2: What's Your Favorite Book?
def favorite_book(title):
    print(f"One of my favorite books is {title}.")


favorite_book("Alice in Wonderland")


# =============== Exercise 3 ===============
# Exercise 3: Some Geography
def describe_city(city, country="Unknown"):
    print(f"{city} is in {country}.")


describe_city("Reykjavik", "Iceland")
describe_city("Paris")


# =============== Exercise 4 ===============
# Exercise 4: Random
import random


def compare_numbers(user_number):
    random_number = random.randint(1, 100)
    if user_number == random_number:
        print("Success!")
    else:
        print(f"Fail! Your number: {user_number}, Random number: {random_number}")


compare_numbers(50)


# =============== Exercise 5 ===============
# Exercise 5: Let's Create Some Personalized Shirts!
def make_shirt(size="large", text="I love Python"):
    print(f"The size of the shirt is {size} and the text is {text}.")


make_shirt()                          # large shirt, default message
make_shirt("medium")                  # medium shirt, default message
make_shirt("small", "Custom message") # any size, different message

# Bonus: keyword arguments
make_shirt(size="small", text="Hello!")
make_shirt(text="Keyword order doesn't matter", size="XL")


# =============== Exercise 6 ===============
# Exercise 6: Magicians...
magician_names = ['Harry Houdini', 'David Blaine', 'Criss Angel']


def show_magicians(magician_names):
    for name in magician_names:
        print(name)


def make_great(magician_names):
    for index in range(len(magician_names)):
        magician_names[index] = magician_names[index] + " the Great"


make_great(magician_names)
show_magicians(magician_names)


# =============== Exercise 7 ===============
# Exercise 7: Temperature Advice
import random


def get_random_temp():
    return random.randint(-10, 40)


def main():
    temperature = get_random_temp()
    print(f"The temperature right now is {temperature} degrees Celsius.")

    if temperature < 0:
        print("Brrr, that's freezing! Wear some extra layers today.")
    elif temperature < 16:
        print("Quite chilly! Don't forget your coat.")
    elif temperature < 24:
        print("Nice weather.")
    elif temperature < 32:
        print("A bit warm, stay hydrated.")
    else:
        print("It's really hot! Stay cool.")


main()


# =============== Exercise 7bonus ===============
# Exercise 7 Bonus: floats and seasons
import random


def get_season(month):
    if month in (12, 1, 2):
        return "winter"
    elif month in (3, 4, 5):
        return "spring"
    elif month in (6, 7, 8):
        return "summer"
    else:
        return "autumn"


def get_random_temp(season):
    if season == "winter":
        return random.uniform(-10, 10)
    elif season == "spring":
        return random.uniform(5, 23)
    elif season == "summer":
        return random.uniform(20, 40)
    else:
        return random.uniform(5, 25)


def main():
    month = int(input("Enter a month (1-12): "))
    season = get_season(month)
    temperature = round(get_random_temp(season), 1)
    print(f"It's {season}. The temperature right now is {temperature} degrees Celsius.")

    if temperature < 0:
        print("Brrr, that's freezing! Wear some extra layers today.")
    elif temperature < 16:
        print("Quite chilly! Don't forget your coat.")
    elif temperature < 24:
        print("Nice weather.")
    elif temperature < 32:
        print("A bit warm, stay hydrated.")
    else:
        print("It's really hot! Stay cool.")


main()
