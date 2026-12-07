# Daily Challenge: Matrix
MATRIX_STR = '''
7ir
Tsi
h%x
i ?
sM#
$a
#t%'''

# Step 1: Convert the string to a 2D list (matrix)
rows = [line for line in MATRIX_STR.split("\n") if line != ""]
width = max(len(row) for row in rows)
matrix = [list(row.ljust(width)) for row in rows]

# Step 2: Iterate through columns (top to bottom, left to right)
column_chars = []
for col in range(width):
    for row in matrix:
        column_chars.append(row[col])

# Step 3 + Step 4: Keep only letters, replace symbols between letters with a space
decoded_message = ""
gap = False
for char in column_chars:
    if char.isalpha():
        if gap and decoded_message:
            decoded_message += " "
        decoded_message += char
        gap = False
    else:
        gap = True

# Step 5: Print the decoded message
print(decoded_message)