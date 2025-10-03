import os
import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def dateReminder():
    while True:
        user_input = input("Enter a date (yyyy-mm-dd): ").strip()
        try:
            reminder_date = datetime.datetime.strptime(user_input, "%Y-%m-%d").date()
            break
        except ValueError:
            print("Error: Invalid date format. Please use YYYY-MM-DD.")

    today = datetime.date.today()
    if reminder_date < today:
        print("This date has already passed.")
    else:
        days_left = (reminder_date - today).days
        reminders_file = os.path.join(BASE_DIR, "../files/reminders.txt")
        print(f"Saving reminder to {reminders_file}")
        with open(reminders_file, "a") as file:
            file.write(f"{reminder_date} -> {days_left} days left" + "\n")
        print(f"Reminder saved: {reminder_date} -> {days_left} days left")
