import re
import os
from modules.logging_utils import log_time

@log_time
def regexLogCleaner():
    filepath = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../files/access.log")
    with open(filepath, "r") as file:
        log_data = file.readlines()
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        emails = re.findall(email_pattern, "".join(log_data))
        unique_emails = set(emails)
    out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../files/valid_emails.txt")
    with open(out_path, "w") as file:
        for index,email in enumerate(unique_emails):
            file.write(email + "\n")
            print(f"Email {index + 1}: {email}")
        file.write(f"\nTotal unique valid emails found: {len(unique_emails)}\n")
        print(f"\nTotal unique valid emails found: {len(unique_emails)}")
