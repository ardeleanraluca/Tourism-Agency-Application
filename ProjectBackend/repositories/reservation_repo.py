from models import db, Reservation


class ReservationRepository:
    @staticmethod
    def create_reservation(reservation):
        db.session.add(reservation)
        db.session.commit()
        return reservation

    @staticmethod
    def find_by_destinationId(id):
        destination_id = str(id)
        return Reservation.query.filter_by(destination_id=destination_id).all()
