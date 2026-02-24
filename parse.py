import re
import json

with open("extracted_shorts.html", "r") as f:
    html = f.read()

# Try a simpler, purely visual project extraction: look for project covers (links wrapping images)
a_pattern = r'<a\s+[^>]*href=["\'](/[^"\']+)["\'][^>]*>(.*?)</a>'
a_links = re.findall(a_pattern, html, flags=re.DOTALL | re.IGNORECASE)

results = []
for href, inner in a_links:
    if "<img" in inner:
        img_match = re.search(r'data-src=["\']([^"\']+)["\']', inner, flags=re.IGNORECASE)
        if not img_match:
             img_match = re.search(r'src=["\']([^"\']+)["\']', inner, flags=re.IGNORECASE)
        
        img = img_match.group(1) if img_match else None
        
        # The title/text could be inside this link, or adjacent. Usually in Adobe Portfolio, 
        # the text is in a <div class="project-title"> inside the link or just after.
        # Let's extract all text from inner
        text = re.sub(r'<[^>]+>', ' ', inner)
        text = ' '.join(text.split())
        
        if img and href not in ["/shorts", "/"]:
            results.append({"href": href, "img": img, "text": text})

# sometimes all the info is in the adjacent elements, let's output it to see
print(json.dumps(results, indent=2))
