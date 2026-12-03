my_name = "Yakov"

user_name = input("What's your name? ")

if user_name.strip().lower() == my_name.lower():
    print("Wow, we have the same name! Are you my clone? 👯")
else:
    print(f"Nice to meet you, {user_name}! But Yakov is still the coolest name 😎")