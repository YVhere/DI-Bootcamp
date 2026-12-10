# Daily Challenge: Advanced Algorithm
import random

list_of_numbers = [random.randint(0, 10000) for _ in range(20000)]

target_number = 3728


def find_pairs(numbers, target):
    """Return all unique pairs (a, b), a <= b, from numbers that sum to target."""
    seen = set()   # numbers we have already passed
    pairs = set()  # found pairs, without duplicates

    for number in numbers:
        needed = target - number
        if needed in seen:
            pair = (min(number, needed), max(number, needed))
            pairs.add(pair)
        seen.add(number)

    return sorted(pairs)


pairs = find_pairs(list_of_numbers, target_number)

for a, b in pairs:
    print(f"{a} and {b} sums to the target_number {target_number}")

print(f"\nTotal pairs found: {len(pairs)}")