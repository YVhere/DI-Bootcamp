# 1. Print all numbers from 1 to 20, inclusive
for number in range(1, 21):
    print(number)

print("---")

# 2. Print every number from 1 to 20 where the index is even
numbers = list(range(1, 21))

for index in range(len(numbers)):
    if index % 2 == 0:
        print(numbers[index])