name = input("Enter your name:")

while True:
    if not name.isdigit() and len(name) >= 3:
        print("thank you")
        break
    name = input("give the correct name:")