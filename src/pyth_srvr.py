# note that this does not support https as it is more a POC for me. If this is adopted, and a specific
# coding language is decided on, and https is actually needed, we can do it then.

import sys, urllib.parse, logging, zoetrope, re
import nvram # Use custom nvram emulator library nvram.py
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

# ----- Basic Config Options -----
SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
PORT = 80
WEB_ROOT =  ROOT_DIR / "data" / "site"
DEFAULT_PAGE = WEB_ROOT / "status-overview.html"
LOG_FILE = ROOT_DIR / "server.log"
DEFAULT_MAX_LOG = 2

DATA_EXTS = ('.jsx', '.js', '.asp', '.html', '.txt', '.json')
SCAN_EXTENSIONS = ('.html', '.htm', '.js', '.asp', '.jsx')

# ----- Command Line Argument Parsing ----- 
args = sys.argv[1:]
LOG_IN, LOG_OUT, LOG_HR = "in" in args, "out" in args, "hr" in args
MAX_LOG_SIZE = next((int(a.split(':')[-1]) for a in args if a.startswith('max:')), DEFAULT_MAX_LOG)

if LOG_IN or LOG_OUT:
    logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(message)s',
                        handlers=[logging.FileHandler(str(LOG_FILE)), logging.StreamHandler()])

# ----- Template Helpers -----

# Handle_nvram_dump satisfies nvram requests from web templates, get, and post requests.
# Provides base info in header then uses nvram emulator to retrieve other keys and insert them.
# Some of the keys in these requests are not true nvram keys and are more directives and variables
# some of which I am unsure of. 'Keys' not already in nvram are ignored for now.
def handle_nvram_dump(match):
# remove leading or trailing whitespace
    keys_str = match.group(1).strip()
# keys that every nvram('') request seem to require as a base.
    core_keys = ['wl_unit', 'http_id', 'web_mx', 'web_pb', 'os_updated']
# parse the comma delimited list of requested keys and remove whitespace
    requested_keys = [k.strip() for k in keys_str.split(',') if k.strip()]
# add the requested keys and the core keys together in the same order used by router
    all_keys = list(dict.fromkeys(requested_keys + core_keys))
# these header values are not actual nvram variables as far as I can tell but are included
# in every response to nvram('') in the live router.
    header = (
        "MAX_BRIDGE_ID = 3;\nMAX_VLAN_ID = 15;\nMAXWAN_NUM = 4;\nMAX_PORT_ID = 4;\n"
        "var xifs = [['wan','wan2','wan3','wan4','lan','lan1','lan2','lan3'],"
        "['WAN0','WAN1','WAN2','WAN3','LAN0','LAN1','LAN2','LAN3']];\n\n"
        "nvram = {\n"
    )
# retrieve the value for each key from nvram and create a line for each one.
    lines = [f"\t'{k}': '{nvram.nvram_get(k)}'" for k in all_keys]
# stitch everything together, complete javascript object, and return to sender.
    return header + ",\n".join(lines) + "};"

# ----- Main Server Class -----

# Create our fake 'router', an inherited class of SimpleHTTPRequestHandler
class MockRouter(SimpleHTTPRequestHandler):
# Define initializer method using args and kwargs to accept any positional or keyword arguments
    def __init__(self, *args, **kwargs):
# Create empty dictionary to hold data from current http request
        self.current_request_params = {}
# Pass all arguments and explicit root back to parent class.
        super().__init__(*args, directory=str(WEB_ROOT), **kwargs)

# This wipes the log file if it exceeds the max log size. It does not need to be big as the
# only reason there is logging at the moment is watch what data the pages are requesting
# and ensuring that when I send the requested pages/data I can see any mistakes I might have made.
    def _check_log_size(self):
        if LOG_FILE.exists() and LOG_FILE.stat().st_size > (MAX_LOG_SIZE * 1024 * 1024):
            with open(LOG_FILE, 'w') as f:
                f.write(f"--- Log exceeded {MAX_LOG_SIZE}MB, wiped ---\n")

# Helper method for responding to jsx or cgi requests. Tells the browser to accept cross origin for testing
# And perhaps in general. I dont know what I specifically need to change yet to get it working without cross
# origin being allowed. default content type is tex/javascript unless defined by caller.
    def _send_api_headers(self, content_type='text/javascript'):
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers() # Blank line signals end of header to browser.. will expect body next.

# Template manager. Scans files for tags we understand and replaces then with appropriate values.
    def _scan_and_fill(self, content):
        """Master Scanner for FreshTomato ASP style tags."""
        # Bulk NVRAM dump
        content = re.sub(r"<% nvram\(['\"](.*?)['\"]\);?\s*%>", handle_nvram_dump, content)
        
        # Single NVRAM tags
        content = re.sub(r"<% nv\(['\"]([^\"']+)['\"]\);?\s*%>", 
                         lambda m: str(nvram.nvram_get(m.group(1))), content)
        
        # Dynamic theme loading for pages with exception of Admin-access page which is
        # caught by Single NVRAM tags.
        theme = nvram.nvram_get('web_css') or "default"
        css_tag = f'<link rel="stylesheet" type="text/css" href="{theme}.css" id="guicss">'
        content = re.sub(r"<% css\(\);?\s*%>", css_tag, content)

        # Request-specific variables (cgi_get). Some pages, like saved.cgi, require variables passed
        # through the request of a previous page like admin-access.html when you click save it sends
        # a tomato.cgi request which includes variables like _nextpage and _nextwait which are passed
        # to saved.cgi when it uses cgi_get('_nextwait')
        def get_cgi(m):
            vals = self.current_request_params.get(m.group(1), [""])
            return vals[0] if isinstance(vals, list) else str(vals)
        
        content = re.sub(r"<% cgi_get\(['\"]([^\"']+)['\"]\);?\s*%>", get_cgi, content)
        
        # Mocks of various functions called in tags (more to do listed in todo.txt):

        content = re.sub(r"<% ident\(\);?\s*%>", lambda m: nvram.nvram_get('router_name') or "Tomato", content)
        # just returns all psup() checks as 1 for now
        content = re.sub(r"<% psup\(['\"]([^\"']+)['\"]\);?\s*%>", "1", content)
        # returns set value for now. need to add os_version_last to nvram for nvram lookup
        content = re.sub(r"<% version\(\);?\s*%>", "2026.1", content)
        
        # returns string to be sent to browser as final webpage.
        return content

    # Method for logging takes the direction and data, ensures the log file is not too big
    def log_data(self, direction, data):
        self._check_log_size()
        # Check to see if we are logging in that direction.
        if (direction == "IN" and not LOG_IN) or (direction == "OUT" and not LOG_OUT):
            # Drop it if not
            return
        # If there is something to log then create an info line
        msg = f"{direction} | {self.client_address} | {self.command} {self.path}"
        if data:
            # Log any associated data. Format and log if LOG_HR is true otherwise just log.
            clean = data.replace('\n', ' ').strip() if LOG_HR else data
            msg += f" | Body: {clean}"
        logging.info(msg)

    # Method for managing cgi requests. Main controller of simulated router actions.
    def _handle_cgi(self, posted_body=None):
        # Split the url at the '?' and take the filename
        path_only = self.path.split('?')[0]
        # Separate the path from the filename and take only the filename changed to lowercase
        cgi_name = path_only.split('/')[-1].lower()
        
        # Separate the query from the path and convert it to a dictionary.
        raw_params = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        if posted_body:
            # update our dictionary with any other key value pairs that might be in the body
            raw_params.update(urllib.parse.parse_qs(posted_body))
        # Go through each value in the dictionary and ensure it is not a list. If it is
        # Just take the first item and and turn it into a simple key value dictionary
        params = {k: v[0] if isinstance(v, list) else v for k, v in raw_params.items()}

        # Search through the list for a match to the filename we extracted from the path to
        # determine which action to take.
        match cgi_name:

            # httpd.jsx; when you click save on pages like admin-access.html you see a temporary page with a countdown
            # this page is called saved.html and one of the checks it does to see if it can skip the countdown
            # is send a request for httpd.jsx which has one line: isup.httpd = parseInt('<% psup("httpd"); %>');
            # and the function psup can be found in misc.c in the freshtomato source. parseInt converts a string 42 into
            # integer 42. So I just assumed the ultimate response is 1 or 0. So for now, i just return isup.httpd=1
            case 'httpd.jsx':
                self._send_api_headers()
                response = b"isup.httpd = 1;"

            # update.cgi for graphs and the like. Create new helper functions in zoetrope.py and call them here
            case 'update.cgi':
                self._send_api_headers()
                exec_type = params.get('exec')
                if exec_type == 'bandwidth':
                    response = zoetrope.get_24hr_data().encode()
                elif exec_type == 'netdev':
                    response = zoetrope.get_rt_data().encode()
                else: response = b""

            # tomato.cgi when clicking save on the admin-access page. (perhaps more pages.. not sure yet)
            case 'tomato.cgi':
                # load current nvram keys and values then only update keys that already exist
                # we only update existing keys because we are not yet sure of what every k=v pair
                # included in the update is. Some are keys, some are not, cant always be sure based
                # on format.
                current_nvram = nvram.load_nvram()
                for key, val in params.items():
                    if key in current_nvram:
                        nvram.nvram_set(key, val)
                
                # Grabbing the path in a way that works for both windows and linux.
                wait_page_path = WEB_ROOT / "saved.asp"
                if wait_page_path.exists():
                    # Open the file for reading if it exists
                    with open(wait_page_path, 'r', encoding='utf-8') as f:
                        # Call scan and fill to replace tags with nvram data encode in utf-8
                        response = self._scan_and_fill(f.read()).encode('utf-8')
                    # Send to browser as HTML to be rendered
                    self._send_api_headers(content_type='text/html')
                else:
                    # If the asp file is missing just send us to _nextpage for now.
                    self._send_api_headers(content_type='text/html')
                    next_p = params.get('_nextpage', DEFAULT_PAGE.name)
                    response = f"<html><script>window.location.replace('{next_p}');</script></html>".encode()
  
          # If we dont know the cgi being asked for say so.
            case _:
                self._send_api_headers()
                response = f"// No handler for {cgi_name}".encode()

        # Log the data. If there are any weird characters that might cause a crash replace them with ?.
        self.log_data("OUT", response.decode(errors='replace'))
        # Send response to browser.
        self.wfile.write(response)

    def do_GET(self):
        # Grab raw query string
        query = urllib.parse.urlparse(self.path).query
        # Turn it into a dictionary of lists and save it for evaluation and disection
        self.current_request_params = urllib.parse.parse_qs(query)
        
        # Log get request (if logging)
        self.log_data("IN", "")
        # If no specific page is requested then direct to default page.
        if self.path in ('/', ''): self.path = "/status-overview.html"
        
        # Intercept specific file types that trigger updates etc..
        if '.cgi' in self.path.lower() or self.path.lower().endswith('.jsx'):
            # If it is one we understand as being generated by HTTPD then we dont look for it in the root
            # and just pass it to _handle_cgi to be processed there.
            if any(x in self.path.lower() for x in ['update.cgi', 'httpd.jsx', 'tomato.cgi']):
                return self._handle_cgi()

        # Process all other page requests here
        if self.path.lower().endswith(DATA_EXTS):
            # Translate path
            full_path = Path(self.translate_path(self.path))
            # Ensure it is a file not a folder
            if full_path.is_file():
                # Open file for reading, encode for web, replace errors with ?.
                with open(full_path, 'r', encoding='utf-8', errors='replace') as f:
                    content = f.read()
                # If the file is of a type that reqires tags to be filled then replace them
                if self.path.lower().endswith(SCAN_EXTENSIONS):
                    content = self._scan_and_fill(content)
                # Send 'OK' response to browser to prep it to recieve response.
                self.send_response(200)
                # Tell browser what kind of file is coming
                self.send_header("Content-Type", self.guess_type(str(full_path)))
                # Send blank line so browser knows the actual page is coming next
                self.end_headers()
                # Encode content as utf-8 and push it out to the browser.
                self.wfile.write(content.encode('utf-8'))
                return
        # If we have gotten this far then the file does not require our specific attention
        # so pass it back to our parent to deal with.
        return super().do_GET()


    def do_POST(self):
        # Get the content lenght of the data coming with the post if no length in header default to 0
        length = int(self.headers.get('Content-Length', 0))
        # If length is greater than 0 read length bytes, decode utf-8, replacing errors with ?, into body
        body = self.rfile.read(length).decode('utf-8', errors='replace') if length > 0 else ""
        # Turn it into a dictionary of lists and save it for evaluation and disection
        self.current_request_params = urllib.parse.parse_qs(body)
        
        # Log post request and body
        self.log_data("IN", body)
        # Check if directed at a cgi file if it is send it to _handle_cgi for processing
        if '.cgi' in self.path.lower():
            self._handle_cgi(posted_body=body)
        # Otherwise send it to do_get
        else:
            self.do_GET()

# run only if this file is specifically started from command.
if __name__ == "__main__":
    # print starting message
    print(f"Mock Router starting on port {PORT}...")
    # try start the server to listen on every interface at specified port until manually killed (crtl-c)
    try:
        HTTPServer(('0.0.0.0', PORT), MockRouter).serve_forever()
    except KeyboardInterrupt:
        # Shutdown message.
        print("\nShutting down.")

