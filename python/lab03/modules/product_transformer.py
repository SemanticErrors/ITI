import json
import os
from modules.logging_utils import log_time

@log_time
def productDataTransformer():
    product_names = input("Enter product names (comma-separated): ").split(',')
    while True:
        try:
            product_prices = list(map(float, input("Enter product prices (comma-separated): ").split(',')))
            break
        except ValueError:
            print("Invalid input for prices. Please enter numeric values.")
            return
    paired_products = zip(product_names, product_prices)
    filtered_products = filter(lambda x: x[1] > 0, paired_products)
    transformed_products = map(lambda x: {"product": x[0], "price": x[1], "discounted": round(x[1] * 0.9, 2)}, filtered_products)
    final = list(transformed_products)
    json_data = json.dumps(final, indent=4)
    file_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../files/products.json")
    with open(file_path, "w") as f:
        f.write(json_data)
