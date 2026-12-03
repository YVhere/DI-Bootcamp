# Ask for favorite fruits and store them in a list
fruits_input = input("Enter your favorite fruits, separated by spaces: ")
favorite_fruits = fruits_input.lower().split()

# Ask for any fruit
fruit = input("Enter the name of any fruit: ").strip().lower()

if fruit in favorite_fruits:
    print("You chose one of your favorite fruits! Enjoy!")
else:
    print("You chose a new fruit. I hope you enjoy it!")