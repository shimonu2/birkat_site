
import csv
import os
import requests
import time
from urllib.parse import urlparse

# Source CSV file
CSV_FILE = '/Users/noamuziel/Downloads/products.csv'
# Destination directory
DEST_DIR = 'public/images'

def download_images():
    if not os.path.exists(DEST_DIR):
        os.makedirs(DEST_DIR)
        print(f"Created directory: {DEST_DIR}")

    downloads = 0
    errors = 0
    skipped = 0

    with open(CSV_FILE, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            image_url = row.get('image')
            if not image_url:
                continue

            # Extract filename from URL
            parsed_url = urlparse(image_url)
            filename = os.path.basename(parsed_url.path)
            
            if not filename:
                print(f"Skipping invalid URL: {image_url}")
                continue

            dest_path = os.path.join(DEST_DIR, filename)

            if os.path.exists(dest_path):
                print(f"Skipping existing: {filename}")
                skipped += 1
                continue

            try:
                print(f"Downloading: {filename} from {image_url}")
                response = requests.get(image_url, timeout=10)
                if response.status_code == 200:
                    with open(dest_path, 'wb') as img_file:
                        img_file.write(response.content)
                    downloads += 1
                else:
                    print(f"Failed to download {image_url}: Status {response.status_code}")
                    errors += 1
            except Exception as e:
                print(f"Error downloading {image_url}: {e}")
                errors += 1
            
            # Be nice to the server
            # time.sleep(0.1) 

    print(f"\nSummary:")
    print(f"Downloaded: {downloads}")
    print(f"Skipped (Existing): {skipped}")
    print(f"Errors: {errors}")

if __name__ == '__main__':
    download_images()
