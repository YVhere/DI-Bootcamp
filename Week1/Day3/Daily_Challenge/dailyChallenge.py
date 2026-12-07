# Challenge 1: Letter Index Dictionary
word = input("Enter a word: ")

letters = {}

for index, letter in enumerate(word):
    if letter in letters:
        letters[letter].append(index)
    else:
        letters[letter] = [index]

print(letters)

# Challenge 2: Affordable Items
def affordable_items(items_purchase, wallet):
    # Clean the wallet: "$1,000" -> 1000
    money = int(wallet.replace("$", "").replace(",", ""))

    basket = []

    for item, price in items_purchase.items():
        # Clean the price the same way
        price = int(price.replace("$", "").replace(",", ""))
        if price <= money:
            basket.append(item)
            money -= price  # update the wallet after buying

    if not basket:
        return "Nothing"
    else:
        return sorted(basket)


items_purchase = {"Water": "$1", "Bread": "$3", "TV": "$1,000", "Fertilizer": "$20"}
wallet = "$300"
print(affordable_items(items_purchase, wallet))

items_purchase = {"Apple": "$4", "Honey": "$3", "Fan": "$14", "Bananas": "$4", "Pan": "$100", "Spoon": "$2"}
wallet = "$100"
print(affordable_items(items_purchase, wallet))

items_purchase = {"Phone": "$999", "Speakers": "$300", "Laptop": "$5,000", "PC": "$1200"}
wallet = "$1"
print(affordable_items(items_purchase, wallet))