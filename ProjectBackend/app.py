from flask import Flask
from flask_cors import CORS
import ssl

from controllers.auth_controller import auth_blueprint
from controllers.destination_cotroller import destination_blueprint
from controllers.reservation_controller import reservation_blueprint
from models import db

app = Flask(__name__)

CORS(app, supports_credentials=True, origins='https://localhost:4200')
app.config.from_pyfile('config.py')
db.init_app(app)

with app.app_context():
    try:
        db.create_all()
        db.session.commit()
    except Exception as e:
        print("Error creating tables:", e)

app.register_blueprint(auth_blueprint)
app.register_blueprint(destination_blueprint)
app.register_blueprint(reservation_blueprint)

if __name__ == '__main__':
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain('localhost.pem', 'localhost-key.pem')

    app.run(ssl_context=context)

# flask run --cert=localhost.pem --key=localhost-key.pem