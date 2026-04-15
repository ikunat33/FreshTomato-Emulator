#!/usr/bin/env python3
# The above line allows nvram to be called from anwhere in the live docker image
# using the same syntax as on the router it supports get set and show.. and has a scraper function

# This is the library for emulating the FreshTomato nvram. It can be used without an intial nvram file but
# includes a scraper tool that can scan a FreshTomato archive made with my ftarchive tool and build an initial
# nvram file that way. usage:
# python3 nvram.py scrape /path/to/your/web/files
# There is no tool yet for importing directly from an nvram save file.


from pathlib import Path
import sys
import re

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
DATA_DIR = SCRIPT_DIR.parent / "data"

NVRAM_FILE = ROOT_DIR / "emulator.nvram"
DELIMITER = "`" # this tells it what newline delimiter to use.

# Just loads nvram file into memory
def load_nvram():
    # If the file does not exist return an empty dictionary.
    if not NVRAM_FILE.exists(): return {}
    # try running code.. if anything bad happens do the except which returns an empty dictionary.
    try:
        # open the nvram fiel using utf-8
        with open(NVRAM_FILE, 'r', encoding='utf-8') as f:
            # reads the entire file stripping extra spaces or newlines 
            # there should not be any because of how it is built
            content = f.read().strip()
            if not content: return {}
            # Split by the backtick delimiter, then by the first equals sign
            # Might have to revisit this for reading certificates or scripts from nvram
            # Works for now.
            items = [item.split('=', 1) for item in content.split(DELIMITER) if '=' in item]
            # Convert the list into dictionary form and return it.
            return dict(items)
    except: return {}

# Take dictionary of keys and values and convert it into our nvram format.
def save_nvram(data):
    # convert the dictionary back into a list and join it into a long string using the delimiter.
    content = DELIMITER.join([f"{k}={v}" for k, v in sorted(data.items())])
    # open the file for writing.. it might be an idea to back it up first in case something happens
    # between erasing the file when it is opened for writing and the actual writing fo the file.
    # works for now.
    with open(NVRAM_FILE, 'w', encoding='utf-8') as f:
        f.write(content)

# This is the scraper that will create an nvram file by scanning all the files in the archive you are
# using for the emulator.
def nvram_scrape(archive_path):
    # Convert input string to a Path object
    archive_dir = Path(archive_path)

    # Check if path exists before starting
    if not archive_dir.exists() or not archive_dir.is_dir():
        print(f"Error: The path '{archive_dir}' does not exist or is not a directory.")
        return

    # This regex finds the entire 'nvram = { ... };' block in scanned files
    block_pattern = re.compile(r'nvram\s*=\s*\{(.*?)\};', re.DOTALL)
    
    # This regex pulls 'key': 'value' pairs out of that specific block
    kv_pattern = re.compile(r"['\"]([a-zA-Z0-9_.-]+)['\"]\s*:\s*['\"](.*?)['\"]")
    
    # This is the empty dictionary to save any k,v pairs in.
    discovered_data = {}
    # Only bother looking at files with these extensions
    target_exts = ('.asp', '.jsx', '.js', '.html', '.htm')

    # Let user know we have started scraping, traverse given directory and all subs.
    print(f"Scraping {archive_path} for nvram block data...")
    # search the path recursively for all files
    for file_path in archive_dir.rglob('*'):
          # if the file has the right extension and it is a file
        if file_path.suffix.lower() in target_exts and file_path.is_file():
            # try working with that file but if you can't go to except.
            try:
                # Open the file and read it into content ignore any strange characters 
                with file_path.open('r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                    # Find all nvram blocks in the file
                    blocks = block_pattern.findall(content)
                    for block in blocks:
                        # Only search for k,v pairs inside the captured block
                        pairs = kv_pattern.findall(block)
                        # process all k,v pairs found
                        for key, val in pairs:
                            # If we don't have this k yet, or we do and the old v is empty
                            # this time v is not empty then
                            if key not in discovered_data or (discovered_data[key] == "" and val != ""):
                                #add the k and v to the dictionary
                                discovered_data[key] = val
            except Exception as e:
                # Print the error so you know WHICH file failed
                print(f"Warning: Could not read {file_path.name}: {e}")
                continue

    # load up current nvram
    data = load_nvram()
    # check each k, v in discovered_data
    for key, val in discovered_data.items():
        # against our existing nvram to see if k needs to be added or have its v updated.
        if key not in data or data[key] == "":
            # add and update those that do.
            data[key] = val
    # save the updated nvram
    save_nvram(data)
    print(f"Success! {len(discovered_data)} keys/values captured from nvram blocks.")

# the rest of these are prety straight forward.

def nvram_set(key, value):
    data = load_nvram()
    data[key] = value
    save_nvram(data)
    print(f"Set {key}={value}")

def nvram_get(key):
    data = load_nvram()
    value = data.get(key, "")
    print(value)
    return value

def nvram_show():
    data = load_nvram()
    for key in sorted(data.keys()):
        print(f"{key}={data[key]}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 nvram.py [set k=v | get k | show | scrape <path>]")
        sys.exit(1)

    cmd = sys.argv[1].lower()
    if cmd == "scrape" and len(sys.argv) > 2:
        nvram_scrape(sys.argv[2])
    elif cmd == "set" and len(sys.argv) > 2:
        pair = sys.argv[2].split('=', 1)
        if len(pair) == 2: nvram_set(pair[0], pair[1])
    elif cmd == "get" and len(sys.argv) > 2:
        nvram_get(sys.argv[2])
    elif cmd == "show":
        nvram_show()

