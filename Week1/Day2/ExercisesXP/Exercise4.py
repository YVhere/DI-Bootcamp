# Recap:
# An integer (int) is a whole number without a decimal point: 2, 10, -5
# A float is a number with a decimal point: 1.5, 2.0, 3.14
# 2 is an int, but 2.0 is a float (same value, different type)

numbers = []

for i in range(3, 11):
    value = i / 2
    if value.is_integer():
        value = int(value)
    numbers.append(value)

print(numbers)

# numbers = [int(i / 2) if i % 2 == 0 else i / 2 for i in range(3, 11)]