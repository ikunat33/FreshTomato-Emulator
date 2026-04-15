from pathlib import Path
import re
import time

# --- Configuration ---
SCRIPT_DIR = Path(__file__).resolve().parent
DATA_DIR = SCRIPT_DIR.parent / "data"

DATA_24_FILE = DATA_DIR / "data_24.txt"
DATA_RT_FILE = DATA_DIR / "data_rt.txt"

# --- Internal Cache ---

# cache_24hr is an empty string variable to load our 24 hour data into as it was basically one 
# big string when we intercepted it in the browsers devtools.
cache_24hr = ""
# cache_rt_lines is an empty list for our real time data as there are 300 lines
cache_rt_lines = []

def initialize():
    """Loads master files into memory once at startup."""
    # Tell python we are accessing variables outside the function and not creating new ones
    global cache_24hr, cache_rt_lines
    # Ensure the file exists
    if DATA_24_FILE.exists():
        # Open it with the correct encoding
        with open(DATA_24_FILE, 'r', encoding='utf-8') as f:
            # Read a copy into the string variable.
            cache_24hr = f.read()
   
    # Ensure the file exists
    if DATA_RT_FILE.exists():
        # Open it with correct encoding
        with open(DATA_RT_FILE, 'r', encoding='utf-8') as f:
            # Read each line into the list variable
            cache_rt_lines = [line.strip() for line in f.readlines() if line.strip()]

def rotate_array_by_index(match, index):
    """Cuts and pasts rx/tx arrays based on the UET index."""
    prefix = match.group(1)         # the 'rx:[' or 'tx:[' 
    array_content = match.group(2)  # All the numbers and commas inside the brackets
    suffix = match.group(3)         # the ']' at the end

    # Making sure the array is not empty (just in case)
    if not array_content.strip():
        # if it is just put it back the way it was found and quietly walk away.
        return match.group(0)

    # Split numbers into a clean list
    points = [p.strip() for p in array_content.split(',')]
    
    # Ensure the index doesn't exceed array length (modulo) in case there has been
    # an error in array size or a different array size is being used for some reason.
    # I should probably just check the data when it is loaded and issue an
    # error but this worked for testing smaller data samples and perhaps a warning
    # would be more appropriate. in the case where the array size is correct (1440)
    # then i ends up being exactly what index is anyway.
    i = index % len(points)
    
    # points[i+1:] is everthing from the index+1 to the end
    # points[:i+1] is everything fro the start up to but not including index+1
    # eg. [1 2 3 4 5 6 7 8 9] i=3 rotated=[5 6 7 8 9] + [1 2 3 4]
    # newest point on the graph pops up on the right.
    rotated = points[i+1:] + points[:i+1]
    
    # Paste it all together and send it back with correct spin
    return f"{prefix}{','.join(rotated)}{suffix}"

def get_24hr_data():
    """Returns the full template with all 10 device arrays rotated to 'now'."""
    # If the cache is empty report a problem and stop.
    if not cache_24hr:
        return "Error: 24hr cache empty. Ensure 24_data.txt exists."

    # UET Minute of the day (0-1439)
    # Takes ((Unix Epoch Time floor-div 60) modulus 1440) = current minute of the day.
    current_minute_index = int(time.time() // 60) % 1440
    
    pattern_rx = r'(rx:\s*\[)([\d,.\s]*?)(\])' # Pattern to break up rx arrays into 3 groups
    pattern_tx = r'(tx:\s*\[)([\d,.\s]*?)(\])' # Pattern to break up tx arrays into 3 groups
    
    # Pass index to rotator; re.sub handles all devices in the arrays automatically
    output = re.sub(pattern_rx, lambda m: rotate_array_by_index(m, current_minute_index), cache_24hr)
    output = re.sub(pattern_tx, lambda m: rotate_array_by_index(m, current_minute_index), output)
    
    # return the adjusted arrays to caller
    return output



def get_rt_data():
    """Returns the specific line for the current 2-second block."""
    # Check the the file exists and is not empty
    if not cache_rt_lines:
        # We only return an empty string this time because the real time graph updates differently
        # The 24 hour graph will just stop. The real time graph keeps trying to update every 2 seconds.
        # The lack of data being graphed will be our clue.
        return ""

    # UET 2-second block index (0-299 for a 10 min file)
    # Same idea as in get_24hr_data only now we are going for 2 second intervals
    # Because there are 300 data points the day is effectively segmented into 10 minute intervals
    # The remainder being how many 2 minute intervals into the current 10 minut interval we are;
    # giving us our index number
    current_rt_index = int(time.time() // 2) % len(cache_rt_lines)
    
    # Pull out the approprate line from our list
    line = cache_rt_lines[current_rt_index]
    
    # Decode unicode escape sequences to match original Tomato behavior
    # and return line to caller
    return line.encode('utf-8').decode('unicode_escape')

# Automatically load data when the server imports this file
initialize()

