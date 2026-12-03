# ===== Challenge 1: Multiples of a Number =====
number = int(input("Enter a number: "))
length = int(input("Enter a length: "))

multiples = []
for i in range(1, length + 1):
    multiples.append(number * i)

print(multiples)

#. multiples = [number * i for i in range(1, length + 1)]


# ===== Challenge 2: Remove Consecutive Duplicate Letters =====
word = input("Enter a word: ")

result = ""
for char in word:
    if result == "" or char != result[-1]:
        result = result + char

print(result)