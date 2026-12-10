"""Exercise 1: Convert two lists into a dictionary."""

keys = ['Ten', 'Twenty', 'Thirty']
values = [10, 20, 30]

# zip pairs each key with the value at the same position
result = dict(zip(keys, values))
print(result)
