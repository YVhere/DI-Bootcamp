# Mini-Project #2: Hangman
import random
import string

wordslist = ['correction', 'childish', 'beach', 'python', 'assertive', 'interference', 'complete', 'share', 'credit card', 'rush', 'south']

### YOUR CODE STARTS FROM HERE ###

BODY_PARTS = ["head", "body", "left arm", "right arm", "left leg", "right leg"]
MAX_MISTAKES = len(BODY_PARTS)  # 6

# One picture per number of mistakes: from 0 (empty gallows) to 6 (full body)
GALLOWS = [
    ["     ", "     ", "     "],
    ["  O  ", "     ", "     "],
    ["  O  ", "  |  ", "     "],
    ["  O  ", " /|  ", "     "],
    ["  O  ", " /|\\ ", "     "],
    ["  O  ", " /|\\ ", " /   "],
    ["  O  ", " /|\\ ", " / \\ "],
]


def display_gallows(mistakes):
    """Print the gallows with as many body parts as there are mistakes."""
    head, body, legs = GALLOWS[mistakes]
    print("  +---+")
    print("  |   |")
    print(f"{head} |")
    print(f"{body} |")
    print(f"{legs} |")
    print("=========")


def hidden_word(secret, guessed):
    """Return the word with stars instead of letters that were not guessed."""
    result = ""
    for char in secret:
        if char == " " or char in guessed:
            result += char
        else:
            result += "*"
    return result


def get_letter(guessed):
    """Ask until the player enters one new English letter, then return it."""
    while True:
        letter = input("Guess a letter: ").strip().lower()
        if len(letter) != 1 or letter not in string.ascii_lowercase:
            print("Please enter one English letter (a-z).")
        elif letter in guessed:
            print(f"You already tried '{letter}'. Choose another letter.")
        else:
            return letter


def is_solved(secret, guessed):
    """Return True if every letter of the word has been guessed."""
    for char in secret:
        if char != " " and char not in guessed:
            return False
    return True


def play_round(secret):
    """Play one game with the given word."""
    guessed = []
    mistakes = 0

    while mistakes < MAX_MISTAKES and not is_solved(secret, guessed):
        print()
        display_gallows(mistakes)
        print(f"Word: {hidden_word(secret, guessed)}")
        print(f"Tried letters: {' '.join(sorted(guessed))}")
        print(f"Mistakes: {mistakes}/{MAX_MISTAKES}")

        letter = get_letter(guessed)
        guessed.append(letter)

        if letter in secret:
            print(f"Yes! '{letter}' is in the word.")
        else:
            print(f"No '{letter}' in the word. The {BODY_PARTS[mistakes]} is added to the gallows.")
            mistakes += 1

    print()
    display_gallows(mistakes)
    if is_solved(secret, guessed):
        print(f"You won! The word was: {secret}")
    else:
        print(f"Game over! The word was: {secret}")


def main():
    """Start the game and offer to play again."""
    print("Welcome to HANGMAN!")
    while True:
        word = random.choice(wordslist)
        play_round(word)
        again = input("\nPlay again? (y/n): ").strip().lower()
        if again != "y":
            print("Goodbye!")
            break


if __name__ == "__main__":
    main()