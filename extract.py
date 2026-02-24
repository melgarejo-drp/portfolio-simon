import urllib.request
import re
import json

def get_html(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req).read().decode('utf-8')

html = get_html("https://simonmelgarejo.myportfolio.com/shorts")

# We want to extract blocks containing links, titles, roles, and images on Adobe Portfolio.
# Often there's an item or grid element containing the link and the image.

# Try finding elements with <a href="/something" or <img src="..."
# Specifically, we can just look for the JSON data if it's there, or regex for <div class="project-cover" ...
# Let's just print a large chunk or structural matches.
with open('extracted_shorts.html', 'w') as f:
    f.write(html)
print("Saved html to extracted_shorts.html")
