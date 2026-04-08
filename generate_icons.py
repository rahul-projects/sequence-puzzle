import os
from PIL import Image, ImageDraw, ImageFont

def create_icon(size, filename):
    # Create a simple icon with a star pattern for the game
    img = Image.new('RGB', (size, size), color = (135, 206, 235)) # sky blue background
    draw = ImageDraw.Draw(img)

    # Draw some shapes to represent pattern (Circle, Square, Triangle)
    center = size // 2
    offset = size // 4
    radius = size // 8

    # Circle
    draw.ellipse((center - offset - radius, center - radius, center - offset + radius, center + radius), fill=(255, 0, 0)) # Red

    # Square
    draw.rectangle((center - radius, center - radius, center + radius, center + radius), fill=(0, 255, 0)) # Green

    # Triangle
    points = [(center + offset, center - radius), (center + offset - radius, center + radius), (center + offset + radius, center + radius)]
    draw.polygon(points, fill=(255, 255, 0)) # Yellow

    # Inner pattern dots
    draw.ellipse((center - offset - radius//4, center - radius//4, center - offset + radius//4, center + radius//4), fill=(255, 255, 255))
    draw.rectangle((center - radius//4, center - radius//4, center + radius//4, center + radius//4), fill=(255, 255, 255))
    draw.polygon([(center + offset, center - radius//4), (center + offset - radius//4, center + radius//4), (center + offset + radius//4, center + radius//4)], fill=(255, 255, 255))

    img.save(f"pattern-puzzle-game/icons/{filename}")

create_icon(192, 'icon-192.png')
create_icon(512, 'icon-512.png')
print("Icons created successfully")
