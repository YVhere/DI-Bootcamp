my_tuple = (1, 2, 3)
print("Original tuple:", my_tuple)

# Try to add more integers to the tuple:
# my_tuple.append(4)
# AttributeError: 'tuple' object has no attribute 'append'

# my_tuple[0] = 10
# TypeError: 'tuple' object does not support item assignment

# Why? Tuples are immutable: once a tuple is created, it cannot be changed.
# We cannot add, remove or change its items.

# The only way: create a NEW tuple that contains the old items + the new ones
new_tuple = my_tuple + (4, 5)
print("New tuple:", new_tuple)
print("Original tuple is still the same:", my_tuple)