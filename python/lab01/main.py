# Lab:

# 1. Program that prints hello world
print("Hello, world!")


# 2. Application to take a number in binary form from the user, and print it as a decimal
def binary_to_decimal():
    binary_str = input("Enter a binary number: ")
    unique_chars = set(binary_str)

    for char in unique_chars:
        if char not in ('0', '1'):
            print("Invalid binary number")
            return
            
    decimal_value = int(binary_str, 2)
    print("Decimal value:", decimal_value)

binary_to_decimal()


# 3. Function that checks divisibility and returns Fizz/Buzz/FizzBuzz
def fizz_buzz_checker(number):
    try:
        number = int(number)
        if number % 3 == 0 and number % 5 == 0:
            print("FizzBuzz")
        elif number % 3 == 0:
            print("Fizz")
        elif number % 5 == 0:
            print("Buzz")
    except ValueError:
        print("Input is not a valid integer")

fizz_buzz_checker(input("Enter a number: "))


# 4. Ask the user to enter the radius of a circle and print its calculated area and circumference
def calculate_circle_properties(radius_input):
    radius = float(radius_input)
    area = (22 / 7) * (radius ** 2)
    circumference = 2 * (22 / 7) * radius
    print("Area:", area)
    print("Circumference:", circumference)

calculate_circle_properties(input("Enter circle radius: "))


# 5. Ask the user for their name and email with validation
def get_user_info():
    while True:
        name = input("Enter your name: ").strip()
        if not name:
            print("Name cannot be empty.")
            continue
        if any(char.isdigit() for char in name):
            print("Name cannot contain digits.")
            continue
        break

    email = input("Enter your email: ")
    print("Name:", name)
    print("Email:", email)

get_user_info()


# 6. Count occurrences of the substring 'iti' in a string
def count_iti_substring(text):
    occurrence_count = text.count('iti')
    for _ in range(occurrence_count):
        print("iti")

count_iti_substring(input("Enter a string: "))
