# Mini-Project: Tic Tac Toe


def create_board():
    """Return an empty 3x3 board (a 2D list)."""
    return [[" ", " ", " "] for _ in range(3)]


def display_board(board):
    """Print the current state of the board."""
    print("TIC TAC TOE")
    print("*****************")
    for i, row in enumerate(board):
        print(f"*   {row[0]} | {row[1]} | {row[2]}   *")
        if i < 2:
            print("*  ---|---|---  *")
    print("*****************")


def ask_number(text):
    """Ask for a number from 1 to 3 until the input is valid."""
    while True:
        answer = input(text)
        if answer in ("1", "2", "3"):
            return int(answer) - 1  # the list starts at index 0
        print("Please enter 1, 2 or 3.")


def player_input(player, board):
    """Ask the player for a move and return (row, col) of an empty cell."""
    print(f"\nPlayer {player}'s turn...\n")
    while True:
        row = ask_number("Enter row: ")
        col = ask_number("Enter column: ")
        if board[row][col] == " ":
            return row, col
        print("This cell is taken, choose another one.")


def check_win(board, player):
    """Return True if the player has three in a row."""
    for i in range(3):
        # row i or column i
        if board[i][0] == board[i][1] == board[i][2] == player:
            return True
        if board[0][i] == board[1][i] == board[2][i] == player:
            return True
    # two diagonals
    if board[0][0] == board[1][1] == board[2][2] == player:
        return True
    if board[0][2] == board[1][1] == board[2][0] == player:
        return True
    return False


def check_tie(board):
    """Return True if there are no empty cells left."""
    for row in board:
        if " " in row:
            return False
    return True


def play():
    """Main game loop."""
    print("Welcome to TIC TAC TOE!\n")
    board = create_board()
    player = "X"

    while True:
        display_board(board)
        row, col = player_input(player, board)
        board[row][col] = player

        if check_win(board, player):
            display_board(board)
            print(f"\nPlayer {player} wins! Congratulations!")
            break
        if check_tie(board):
            display_board(board)
            print("\nIt's a tie!")
            break

        # switch to the next player
        if player == "X":
            player = "O"
        else:
            player = "X"


play()