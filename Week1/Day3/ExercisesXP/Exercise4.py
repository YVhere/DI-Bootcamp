# Exercise 4: Disney Characters
users = ["Mickey", "Minnie", "Donald", "Ariel", "Pluto"]

# 1. Characters -> indices
char_to_index = {}
for index, name in enumerate(users):
    char_to_index[name] = index
print(char_to_index)

# 2. Indices -> characters
index_to_char = {}
for index, name in enumerate(users):
    index_to_char[index] = name
print(index_to_char)

# 3. Sorted characters -> indices
sorted_to_index = {}
for index, name in enumerate(sorted(users)):
    sorted_to_index[name] = index
print(sorted_to_index)