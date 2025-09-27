def get_valid_int(prompt: str) -> int:
    while True:
        value = input(prompt)
        if value.isdigit():
            return int(value)
        print('Invalid input. enter a valid integer.')


def get_valid_float(prompt: str) -> float:
    while True:
        value = input(prompt)
        try:
            return float(value)
        except ValueError:
            print('Invalid input. enter a valid number.')


def get_valid_name(prompt: str, existing_names=None) -> str:
    existing_names = existing_names or []
    while True:
        name = input(prompt).strip()
        if not name.isalpha():
            print("Invalid name. (no digits/symbols) allowed only letters.")
        elif name in existing_names:
            print("""
            This name already exists.
            Please enter a unique name.
            """)
        else:
            return name
