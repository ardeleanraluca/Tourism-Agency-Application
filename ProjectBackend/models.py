import uuid

from flask_sqlalchemy import SQLAlchemy

from enums import UserRole

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(512), nullable=False)
    role = db.Column(db.Enum(UserRole), nullable=False)


class Destination(db.Model):
    __tablename__ = 'destinations'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    price_per_night = db.Column(db.Float, nullable=False)
    available_spots = db.Column(db.Integer, nullable=False)
    discount = db.Column(db.Float, nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    description = db.Column(db.Text, nullable=False)
    image = db.Column(db.LargeBinary(100), nullable=True)
    imageName = db.Column(db.String(100), nullable=True)

class Reservation(db.Model):
    __tablename__ = 'reservations'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()), nullable=False)
    reservation_date = db.Column(db.Date, nullable=False)
    total_price = db.Column(db.Float, nullable=False)
    reserved_spots = db.Column(db.Integer, nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    destination_id = db.Column(db.String(36), db.ForeignKey('destinations.id'), nullable=False)
    destination = db.relationship('Destination', backref='reservations')
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    user = db.relationship('User', backref='reservations')

