from flask import Flask, render_template, send_from_directory, make_response
import os

app = Flask(__name__)

# Configure static folder
app.static_folder = 'gaming-website/gaming-website/src'
app.static_url_path = '/static'

@app.route('/')
def index():
    """Serve the main index page"""
    response = make_response(render_template('index.html'))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@app.route('/about')
def about():
    """Serve the about page"""
    response = make_response(render_template('about.html'))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@app.route('/games')
def games():
    """Serve the games page"""
    response = make_response(render_template('games.html'))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@app.route('/contact')
def contact():
    """Serve the contact page"""
    response = make_response(render_template('contact.html'))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@app.route('/static/<path:filename>')
def static_files(filename):
    """Serve static files (CSS, JS)"""
    return send_from_directory('gaming-website/gaming-website/src', filename)

@app.route('/scripts/<path:filename>')
def scripts(filename):
    """Serve JavaScript files"""
    return send_from_directory('gaming-website/gaming-website/src/scripts', filename)

if __name__ == '__main__':
    # Create templates directory if it doesn't exist
    if not os.path.exists('templates'):
        os.makedirs('templates')
    
    # Move HTML files from gaming-website/gaming-website/src directory to templates directory
    html_files = ['index.html', 'about.html', 'games.html', 'contact.html']
    for html_file in html_files:
        src_path = os.path.join('gaming-website', 'gaming-website', 'src', html_file)
        dest_path = os.path.join('templates', html_file)
        
        # Always copy the file from src to templates (overwrite if exists)
        if os.path.exists(src_path):
            with open(src_path, 'r', encoding='utf-8') as f:
                content = f.read()
            with open(dest_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Updated {html_file} in templates directory")
        else:
            print(f"Warning: {html_file} not found in gaming-website/gaming-website/src directory")
    
    print("Starting EduFun Games Flask Server...")
    print("Visit http://localhost:5000 to play the games!")
    print("Navigation URLs:")
    print("  Home: http://localhost:5000/")
    print("  About: http://localhost:5000/about")
    print("  Games: http://localhost:5000/games")
    print("  Contact: http://localhost:5000/contact")
    app.run(debug=True, host='0.0.0.0', port=5000)
