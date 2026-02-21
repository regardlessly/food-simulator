"""Generate food item images for the Singapore Food Simulator using Gemini API."""
import os
import sys
import time
import json
import base64
import urllib.request
import urllib.error

API_KEY = "AIzaSyBbiRuZ4J6-ee6C2lEz-9FgL8NQ_BO69mc"
MODEL = "gemini-2.5-flash-image"
ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")
os.makedirs(OUT, exist_ok=True)

STYLE = (
    "Close-up food photography, bright natural lighting, appetising and vibrant, "
    "served on a typical Singapore hawker centre plate or bowl, "
    "clean simple background, square 1:1 aspect ratio. "
    "Do NOT include any text, letters, words, labels, titles, captions, or banners anywhere in the image."
)

DISHES = {
    # Rice & Noodles
    "chicken-rice": (
        f"{STYLE} Hainanese Chicken Rice: poached sliced white chicken on fragrant rice, "
        "served with cucumber slices, dark soy sauce drizzle, and a small bowl of clear broth."
    ),
    "char-kway-teow": (
        f"{STYLE} Char Kway Teow: wok-fried flat rice noodles with cockles, Chinese sausage, "
        "bean sprouts, egg, and dark caramelised sauce, slight char and smoky sheen."
    ),
    "laksa": (
        f"{STYLE} Katong Laksa: rich creamy coconut curry broth with short rice noodles, "
        "prawns, fish cake slices, cockles, and fresh laksa leaves on top, vibrant orange-red colour."
    ),
    "nasi-lemak": (
        f"{STYLE} Nasi Lemak: coconut-scented white rice served with sambal chilli, "
        "crispy fried anchovies (ikan bilis), roasted peanuts, half a hard-boiled egg, and cucumber slices, "
        "on a banana leaf."
    ),
    "wanton-mee-dry": (
        f"{STYLE} Wanton Mee dry style: thin egg noodles tossed in dark sauce with char siu slices, "
        "spring onion garnish, and a side of wanton dumplings in clear soup."
    ),
    "wanton-mee-soup": (
        f"{STYLE} Wanton Mee soup: thin egg noodles in clear pork broth with plump wanton dumplings, "
        "char siu slices, and spring onion, light golden broth."
    ),
    "fried-rice": (
        f"{STYLE} Egg Fried Rice: golden wok-fried rice with scrambled egg, spring onion, "
        "and a light soy glaze, served on a hawker plate."
    ),
    "bak-chor-mee": (
        f"{STYLE} Bak Chor Mee dry: thin mee kia noodles tossed with minced pork, "
        "pork liver slices, vinegar, chilli, and crispy lard bits, with mushrooms."
    ),
    "hokkien-mee": (
        f"{STYLE} Hokkien Mee: thick yellow noodles and rice vermicelli stir-fried with prawns, "
        "squid, egg, and pork in rich prawn stock, with sambal and calamansi lime on the side."
    ),
    "mee-rebus": (
        f"{STYLE} Mee Rebus: yellow noodles smothered in a thick sweet-savoury potato-based gravy, "
        "topped with hard-boiled egg, bean sprouts, fried shallots, spring onion, and a wedge of lime."
    ),
    "mee-goreng": (
        f"{STYLE} Mee Goreng Malay: yellow noodles stir-fried in a rich tomato-chilli sauce, "
        "with potato cubes, tofu, egg, and bean sprouts, vibrant orange-red colour."
    ),
    "prawn-noodles": (
        f"{STYLE} Prawn Noodles soup: yellow noodles and rice vermicelli in a deep reddish prawn-pork broth, "
        "topped with fresh prawns, pork slices, bean sprouts, and fried shallots."
    ),
    "lor-mee": (
        f"{STYLE} Lor Mee: thick flat yellow noodles in a dark viscous starchy gravy, "
        "topped with braised pork, ngoh hiang, fish cake slices, hard-boiled egg, and a dash of vinegar."
    ),
    "economy-rice": (
        f"{STYLE} Economy Rice (Cai Png): white rice on a plate with two vegetable dishes and one meat dish "
        "(e.g. stir-fried kailan, braised tofu, and char siu), in a typical hawker tray."
    ),
    "mixed-veg-rice": (
        f"{STYLE} Mixed Vegetable Rice: white rice with three vegetable dishes, "
        "e.g. stir-fried spinach, braised pumpkin, and tofu, colourful and wholesome."
    ),

    # Bread & Indian
    "roti-prata-plain": (
        f"{STYLE} Roti Prata plain: two crispy golden-brown flaky flatbreads on a plate, "
        "with a small bowl of fish or dhal curry on the side for dipping."
    ),
    "roti-prata-egg": (
        f"{STYLE} Roti Prata egg: one crispy golden flaky flatbread with egg cooked inside, "
        "served with a small bowl of curry on the side."
    ),
    "thosai": (
        f"{STYLE} Thosai plain: a thin crispy fermented rice-and-lentil crepe, slightly golden, "
        "served with coconut chutney and sambar on the side."
    ),
    "naan": (
        f"{STYLE} Naan with Curry: a soft fluffy leavened flatbread, lightly charred, "
        "served alongside a rich aromatic Indian curry with tender meat."
    ),
    "murtabak": (
        f"{STYLE} Murtabak mutton: a large stuffed pan-fried flatbread filled with spiced minced mutton and egg, "
        "cut into squares, served with a thin curry sauce and pickled onion."
    ),
    "briyani-chicken": (
        f"{STYLE} Chicken Briyani: fragrant long-grain basmati rice cooked with saffron and spices, "
        "served with a large piece of tender spiced chicken, raita, and a boiled egg."
    ),

    # Soups & Porridge
    "bak-kut-teh": (
        f"{STYLE} Bak Kut Teh: tender pork ribs in a rich herbal-peppery broth, "
        "served in a clay pot or bowl with a side of white rice and dark soy sauce with chilli."
    ),
    "fish-ball-soup": (
        f"{STYLE} Fish Ball Soup Noodles: springy white fish balls and noodles in a clear light broth, "
        "garnished with spring onion and fried shallots."
    ),
    "yong-tau-foo": (
        f"{STYLE} Yong Tau Foo soup: five assorted tofu and fish paste stuffed items "
        "(tofu puffs, bitter gourd, lady's finger) in a clear soup with noodles."
    ),
    "congee": (
        f"{STYLE} Congee (Porridge): silky smooth rice porridge in a bowl, "
        "topped with shredded chicken, century egg slices, ginger strips, fried shallots, and spring onion."
    ),
    "sup-tulang": (
        f"{STYLE} Sup Tulang: large mutton bones in a vibrant red spicy broth, "
        "served in a bowl with a straw for the marrow, garnished with coriander."
    ),
    "satay-bee-hoon": (
        f"{STYLE} Satay Bee Hoon: thin rice vermicelli noodles coated in a thick peanut satay sauce, "
        "topped with cockles, cuttlefish, bean sprouts, and kangkong."
    ),

    # Snacks & Sides
    "satay": (
        f"{STYLE} Chicken Satay: six grilled marinated chicken skewers with charred edges, "
        "served with a rich chunky peanut sauce, cucumber cubes, and onion wedges."
    ),
    "popiah": (
        f"{STYLE} Popiah fresh roll: a soft thin crepe wrapped around a filling of braised turnip, "
        "carrot, egg, bean sprouts, and crushed peanuts, sliced to show the cross-section."
    ),
    "spring-roll": (
        f"{STYLE} Fried Spring Rolls: two golden crispy deep-fried spring rolls "
        "with a crunchy exterior, served with a sweet chilli dipping sauce."
    ),
    "otak-otak": (
        f"{STYLE} Otak Otak: two grilled spiced fish paste parcels wrapped in banana leaf, "
        "slightly charred on the outside, opened to reveal the orange fish cake inside."
    ),
    "curry-puff": (
        f"{STYLE} Curry Puff: one golden-brown flaky deep-fried pastry "
        "filled with spiced potato and chicken curry, with a crimped pastry edge."
    ),
    "tau-huay": (
        f"{STYLE} Tau Huay soybean curd: a bowl of silky smooth soft tofu pudding "
        "served in a clear sugar syrup, delicate and white."
    ),
    "goreng-pisang": (
        f"{STYLE} Goreng Pisang: three golden deep-fried battered banana fritters, "
        "crispy on the outside, soft and sweet inside, on a piece of paper."
    ),
    "putu-piring": (
        f"{STYLE} Putu Piring: four small steamed rice flour cakes with a palm sugar (gula melaka) centre, "
        "served on a banana leaf with freshly grated coconut."
    ),
    "kueh-lapis": (
        f"{STYLE} Kueh Lapis: two slices of colourful multi-layered steamed rice cake, "
        "showing distinct pink and white layers, chewy and glossy texture."
    ),

    # Drinks & Desserts
    "teh-tarik": (
        f"{STYLE} Teh Tarik: a frothy pulled milk tea in a glass or cup, "
        "rich golden-brown colour, with a characteristic frothy top from the pulling process."
    ),
    "kopi-o": (
        f"{STYLE} Kopi-O: a small cup of traditional Singapore black coffee sweetened with sugar, "
        "dark rich colour, served in a classic white ceramic kopitiam cup and saucer."
    ),
    "kopi": (
        f"{STYLE} Kopi: traditional Singapore coffee with evaporated milk, "
        "medium brown colour, served in a classic white ceramic kopitiam cup and saucer."
    ),
    "milo-dinosaur": (
        f"{STYLE} Milo Dinosaur: a large iced Milo drink in a tall glass "
        "topped with a generous heap of undissolved Milo powder on top, rich chocolatey colour."
    ),
    "bandung": (
        f"{STYLE} Bandung rose syrup milk drink: a tall glass of bright pink sweet drink "
        "made with rose syrup and evaporated milk, vibrant and creamy."
    ),
    "ice-kachang": (
        f"{STYLE} Ice Kachang: a towering mound of shaved ice drizzled with colourful syrups "
        "(red rose, green pandan, orange) over red beans, attap chee, and grass jelly, "
        "served in a bowl."
    ),
    "chendol": (
        f"{STYLE} Chendol: a bowl of shaved ice with green pandan jelly worms, "
        "red kidney beans, coconut milk, and dark gula melaka palm sugar syrup drizzled on top."
    ),
    "sugarcane-juice": (
        f"{STYLE} Sugarcane Juice: a clear plastic cup of fresh pale green sugarcane juice "
        "with ice, served with a straw, light and refreshing."
    ),
}


def generate_image(prompt, output_path, retries=3):
    """Generate an image using the Gemini API."""
    payload = {
        "contents": [{
            "parts": [{"text": prompt}]
        }],
        "generationConfig": {
            "responseModalities": ["TEXT", "IMAGE"]
        }
    }

    data = json.dumps(payload).encode("utf-8")

    for attempt in range(retries):
        try:
            req = urllib.request.Request(
                ENDPOINT,
                data=data,
                headers={"Content-Type": "application/json"},
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=120) as resp:
                result = json.loads(resp.read().decode("utf-8"))

            candidates = result.get("candidates", [])
            if not candidates:
                print(f"  ⚠ No candidates in response, retrying...")
                continue

            parts = candidates[0].get("content", {}).get("parts", [])
            for part in parts:
                if "inlineData" in part:
                    img_data = base64.b64decode(part["inlineData"]["data"])
                    with open(output_path, "wb") as f:
                        f.write(img_data)
                    return True
                elif "text" in part:
                    print(f"  💬 Model text: {part['text'][:100]}")

            print(f"  ⚠ No image data in response, retrying...")

        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")
            print(f"  ⚠ HTTP {e.code}: {body[:200]}")
            if e.code == 429 or e.code == 503:
                wait = 30 * (attempt + 1)
                print(f"  ⏳ Waiting {wait}s before retry...")
                time.sleep(wait)
            else:
                print(f"  ❌ Non-retryable error")
                return False
        except Exception as e:
            print(f"  ⚠ Error: {e}")
            time.sleep(10)

    return False


def main():
    force = "--force" in sys.argv

    total = len(DISHES)
    success = 0
    failed = []

    for i, (key, prompt) in enumerate(DISHES.items(), 1):
        output_path = os.path.join(OUT, f"{key}.png")

        if os.path.exists(output_path) and not force:
            print(f"[{i}/{total}] ✓ {key}.png already exists, skipping")
            success += 1
            continue

        print(f"[{i}/{total}] 🎨 Generating {key}.png ...")
        ok = generate_image(prompt, output_path)
        if ok:
            size_kb = os.path.getsize(output_path) / 1024
            print(f"[{i}/{total}] ✓ {key}.png saved ({size_kb:.0f} KB)")
            success += 1
        else:
            print(f"[{i}/{total}] ❌ Failed to generate {key}.png")
            failed.append(key)

        if i < total:
            time.sleep(3)

    print(f"\n{'='*50}")
    print(f"Generated {success}/{total} images")
    if failed:
        print(f"Failed: {', '.join(failed)}")
    print(f"Output directory: {OUT}")


if __name__ == "__main__":
    main()
