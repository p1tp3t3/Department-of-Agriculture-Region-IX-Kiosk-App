from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/python/response', methods=['POST'])
def hello():
    data = request.get_json()
    name = data.get('name', 'Guest')
    return jsonify({
        'message': f'Hello {name}, from Python Flask!'
    })

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000)