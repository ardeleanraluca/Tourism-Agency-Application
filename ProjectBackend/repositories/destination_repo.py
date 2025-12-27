from uuid import UUID

from models import Destination, db


class DestinationRepository:
    @staticmethod
    def create_destination(destination):
        db.session.add(destination)
        db.session.commit()
        return destination

    @staticmethod
    def update_destination():
        db.session.commit()

    @staticmethod
    def delete_destination(destination):
        db.session.delete(destination)
        db.session.commit()

    @staticmethod
    def find_by_id(id):
        destination_id = str(id)
        return Destination.query.filter_by(id=destination_id).first()

    @staticmethod
    def find_all():
        return Destination.query.all()

    @staticmethod
    def find_all_destinations_without_offers():
        return Destination.query.filter(Destination.discount <= 0).all()

    @staticmethod
    def find_all_destinations_with_offers():
        return Destination.query.filter(Destination.discount > 0).all()
