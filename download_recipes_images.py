import requests
import json
import os
from urllib.parse import urlparse

# Load recipes
with open('src/data/recipes.json', 'r', encoding='utf-8') as f:
    recipes = json.load(f)

# Create directory
save_dir = 'public/images/recipes'
if not os.path.exists(save_dir):
    os.makedirs(save_dir)

updated_recipes = []

for recipe in recipes:
    url = recipe['imageSrc']
    filename = os.path.basename(urlparse(url).path)
    if not filename:
        filename = f"{recipe['id']}.jpg"
        
    local_path = os.path.join(save_dir, filename)
    public_path = f"/images/recipes/{filename}"
    
    try:
        response = requests.get(url, stream=True)
        if response.status_code == 200:
            with open(local_path, 'wb') as f:
                for chunk in response.iter_content(1024):
                    f.write(chunk)
            print(f"Downloaded {filename}")
            recipe['imageSrc'] = public_path
        else:
            print(f"Failed to download {url}")
    except Exception as e:
        print(f"Error downloading {url}: {e}")
        
    updated_recipes.append(recipe)

# Update JSON with local paths
with open('src/data/recipes.json', 'w', encoding='utf-8') as f:
    json.dump(updated_recipes, f, ensure_ascii=False, indent=2)

print("Images downloaded and JSON updated.")
