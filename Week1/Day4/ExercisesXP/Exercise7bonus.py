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