# Exercise 5: Let's Create Some Personalized Shirts!
def make_shirt(size="large", text="I love Python"):
    print(f"The size of the shirt is {size} and the text is {text}.")


make_shirt()                          # large shirt, default message
make_shirt("medium")                  # medium shirt, default message
make_shirt("small", "Custom message") # any size, different message

# Bonus: keyword arguments
make_shirt(size="small", text="Hello!")
make_shirt(text="Keyword order doesn't matter", size="XL")