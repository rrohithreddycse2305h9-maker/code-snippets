# loops.py
# Demonstrates basic loops in Python: for loop and while loop

def print_numbers_for_loop(n):
    """Print numbers from 1 to n using a for loop."""
    for i in range(1, n + 1):
        print(i)

def print_numbers_while_loop(n):
    """Print numbers from 1 to n using a while loop."""
    i = 1
    while i <= n:
        print(i)
        i += 1

if __name__ == "__main__":
    print("For loop:")
    print_numbers_for_loop(5)
    print("\nWhile loop:")
    print_numbers_while_loop(5)
