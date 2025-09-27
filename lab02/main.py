"""
Python Practice Tasks
=====================

Rules:
    - Everything must be written inside functions.
    - The file should run as a script.
    - When the script starts, the user must see a menu of numbered scenarios  (1: List order, 2: Pepole with favorite color , .....).
    - The user chooses a number, and the program runs the corresponding function.
    - Each task should only run when chosen from the menu.
    - At ANY stage: if the user enters invalid input, the program must:
            * Show an error message
            * Display what valid input looks like
            * Let the user try again (do not crash or exit)

Tasks:
------
"""

import random
from utils import get_valid_int, get_valid_float, get_valid_name

def list_order():
    numbers = [get_valid_int(f"Enter number {i + 1}: ") for i in range(5)]
    print("Ascending order:", sorted(numbers))
    print("Descending order:", sorted(numbers, reverse=True))


def generate_numbers():
    length = get_valid_int("Enter the sequence length: ")
    start = get_valid_int("Enter the starting number: ")
    sequence = [start + i for i in range(length)]
    print("Generated sequence:", sequence)


def calculate_average():
    total, count = 0, 0
    while True:
        value = input("Enter a number (or 'done' to finish): ").strip().lower()
        if value == "done":
            break
        try:
            total += float(value)
            count += 1
        except ValueError:
            print("Invalid input. enter a number or 'done'.")
    if count > 0:
        print(f"Total: {total}, Count: {count}, Average: {total / count}")
    else:
        print("No valid numbers entered.")


def sort_distinct():
    length = get_valid_int("Enter how many numbers you will provide: ")
    numbers = []
    for _ in range(length):
        num = get_valid_float("Enter a number: ")
        if num not in numbers:
            numbers.append(num)
    print("Sorted distinct numbers:", sorted(numbers))


def word_counter():
    sentence = input("Enter a sentence: ").lower()
    words = sentence.split()
    word_counts = {}
    for word in words:
        word_counts[word] = word_counts.get(word, 0) + 1
    for word, count in word_counts.items():
        print(f"'{word}' -> {count}")


def gradebook():
    scores = {}
    total = 0

    for i in range(5):
        name = get_valid_name(f"Enter name for student {i + 1}: ", scores.keys())
        score = get_valid_int(f"Enter score for {name}: ")
        scores[name] = score
        total += score

    highest = max(scores, key=scores.get)
    lowest = min(scores, key=scores.get)

    print(f"Highest score: {scores[highest]} (Student: {highest})")
    print(f"Lowest score: {scores[lowest]} (Student: {lowest})")
    print(f"Average score: {total / len(scores):.2f}")


def shopping_cart():
    items = {}

    while True:
        print("\nShopping Cart Menu:")
        print("1: Add item")
        print("2: Remove item")
        print("3: View items")
        print("4: Checkout & Exit")

        choice = input("Choose an option: ").strip()

        if choice == "1":
            name = input("Enter item name: ")
            price = get_valid_float("Enter item price: ")
            items[name] = price
            print(f"Added {name} for {price:.2f}.")
        elif choice == "2":
            name = input("Enter item name to remove: ")
            if name in items:
                del items[name]
                print(f"Removed {name}.")
            else:
                print("Item not found in cart.")
        elif choice == "3":
            if items:
                for name, price in items.items():
                    print(f"{name}: {price:.2f}")
            else:
                print("Cart is empty.")
        elif choice == "4":
            total_cost = sum(items.values())
            print(f"Checkout complete. Total cost: {total_cost:.2f}")
            break
        else:
            print("Invalid choice. Please select 1-4.")


def guessing_game():
    target = random.randint(1, 20)
    attempts = 0

    while True:
        guess = input("Guess a number between 1 and 20: ").strip()
        if not guess.isdigit():
            print("Invalid input. Please enter a whole number between 1 and 20.")
            continue

        guess = int(guess)
        attempts += 1

        if guess < target:
            print("Too low.")
        elif guess > target:
            print("Too high.")
        else:
            print(f"Correct! The number was {target}. Attempts: {attempts}")
            break

def main():
    tasks = {
        "1": list_order,
        "2": generate_numbers,
        "3": calculate_average,
        "4": sort_distinct,
        "6": word_counter,
        "7": gradebook,
        "8": shopping_cart,
        "9": guessing_game,
    }

    while True:
        print("\n=== Python Practice Tasks ===")
        print("1: List order")
        print("2: Generate a sequence")
        print("3: Average/Total calculator")
        print("4: Sort distinct numbers")
        print("6: Word counter")
        print("7: Gradebook system")
        print("8: Shopping cart")
        print("9: Guessing game")
        print("10: Exit")

        choice = input("Enter a choice: ").strip()

        if choice == "10":
            print("Exiting... Goodbye!")
            break
        elif choice in tasks:
            tasks[choice]()
        else:
            print("Invalid choice. Please select from the menu.")

if __name__ == "__main__":
    main()
