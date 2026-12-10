"""Exercise 3: Zara - working with a nested dictionary."""
brand = {
    "name": "Zara",
    "creation_date": 1975,
    "creator_name": "Amancio Ortega Gaona",
    "type_of_clothes": ["men", "women", "children", "home"],
    "international_competitors": ["Gap", "H&M", "Benetton"],
    "number_stores": 7000,
    "major_color": {
        "France": ["blue"],
        "Spain": ["red"],
        "US": ["pink", "green"],
    },
}

# 1. Change number_stores to 2
brand["number_stores"] = 2

# 2. Describe Zara's clients
print(f"Zara's clients are: {', '.join(brand['type_of_clothes'])}.")

# 3. Add country_creation
brand["country_creation"] = "Spain"

# 4. If international_competitors exists, add "Desigual"
if "international_competitors" in brand:
    brand["international_competitors"].append("Desigual")

# 5. Delete creation_date
brand.pop("creation_date")

# 6. Last international competitor
print(brand["international_competitors"][-1])

# 7. Major colors in the US
print(brand["major_color"]["US"])

# 8. Number of keys
print(len(brand))

# 9. All keys
print(list(brand.keys()))

# Bonus
more_on_zara = {"creation_date": 1975, "number_stores": 10000}
brand.update(more_on_zara)
print(brand)