# recursion.py
# Examples of recursive functions: factorial and Fibonacci

def factorial(n):
    """Calculate factorial of n recursively."""
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)

def fibonacci(n):
    """Return the nth Fibonacci number using recursion."""
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n - 1) + fibonacci(n - 2)

if __name__ == "__main__":
    print("Factorial of 5:", factorial(5))
    print("Fibonacci number at position 7:", fibonacci(7))
