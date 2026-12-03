# Create a set with my favorite numbers
my_fav_numbers = {7, 13, 21}
print("My favorite numbers:", my_fav_numbers)

# Add two new numbers
my_fav_numbers.add(42)
my_fav_numbers.add(99)
print("After adding two numbers:", my_fav_numbers)

# Remove the last number I added
my_fav_numbers.remove(99)
print("After removing the last added number:", my_fav_numbers)

# My friend's favorite numbers
friend_fav_numbers = {3, 7, 10, 42}
print("Friend's favorite numbers:", friend_fav_numbers)

# Concatenate both sets (union)
our_fav_numbers = my_fav_numbers.union(friend_fav_numbers)
print("Our favorite numbers:", our_fav_numbers)