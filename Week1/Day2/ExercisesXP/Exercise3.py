basket = ["Banana", "Apples", "Oranges", "Blueberries"]
print("Start:", basket)

# Remove "Banana"
basket.remove("Banana")
print("After removing Banana:", basket)

# Remove "Blueberries"
basket.remove("Blueberries")
print("After removing Blueberries:", basket)

# Add "Kiwi" to the end
basket.append("Kiwi")
print("After adding Kiwi to the end:", basket)

# Add "Apples" to the beginning
basket.insert(0, "Apples")
print("After adding Apples to the beginning:", basket)

# Count how many times "Apples" appears
apples_count = basket.count("Apples")
print("Apples appear", apples_count, "times")

# Empty the list
basket.clear()

# Print the final state
print("Final basket:", basket)