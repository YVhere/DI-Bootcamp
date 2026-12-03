import random

# 1. Ask for user input
text = input("Enter a string of exactly 10 characters: ")

# 2. Check the length of the string
if len(text) < 10:
    print("String not long enough.")
elif len(text) > 10:
    print("String too long.")
else:
    print("Perfect string")

    # 3. Print the first and last characters
    print("First character: " + text[0])
    print("Last character: " + text[-1])

    # 4. Build the string character by character
    result = ""
    for char in text:
        result = result + char
        print(result)

    # 5. Bonus: jumble the string
    letters = list(text)
    random.shuffle(letters)
    jumbled = "".join(letters)
    print("Jumbled string: " + jumbled)