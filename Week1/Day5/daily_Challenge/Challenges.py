# Daily Challenge: Challenges


# Challenge 1: Sorting
def sort_words():
    """Ask for comma-separated words and print them sorted alphabetically."""
    text = input("Enter words separated by commas: ")
    words = text.split(",")
    words.sort()
    print(",".join(words))


# Challenge 2: Longest Word
def longest_word(sentence):
    """Return the longest word in the sentence (the first one if there is a tie)."""
    words = sentence.split()
    longest = ""
    for word in words:
        if len(word) > len(longest):
            longest = word
    return longest


sort_words()

print(longest_word("Margaret's toy is a pretty doll."))
print(longest_word("A thing of beauty is a joy forever."))
print(longest_word("Forgetfulness is by all means powerless!"))