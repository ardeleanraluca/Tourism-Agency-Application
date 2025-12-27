import json
from datetime import timedelta

from dtos.destination_dto import DestinationDTO
from mappings import DestinationSchema
from repositories.destination_repo import DestinationRepository
from repositories.reservation_repo import ReservationRepository


class DestinationService:
    @staticmethod
    def create_destination(destination_dto):
        destination_dto = DestinationDTO.from_json(destination_dto)
        destination_model = DestinationSchema().map_dto_to_destination(destination_dto)
        destination = DestinationRepository.create_destination(destination_model)
        return destination

    @staticmethod
    def update_destination(uid, destination_dto):
        destination_model = DestinationRepository.find_by_id(uid)
        if not destination_model:
            raise ValueError("Destination with this id does not exist")
        destination_model.id = uid
        destination_model.location = destination_dto.location
        destination_model.price_per_night = destination_dto.price_per_night
        destination_model.start_date = destination_dto.start_date
        destination_model.end_date = destination_dto.end_date
        destination_model.discount = destination_dto.discount
        destination_model.image = destination_dto.image
        destination_model.imageName = destination_dto.imageName
        destination_model.available_spots = destination_dto.available_spots
        destination_model.description = destination_dto.description

        DestinationRepository.update_destination()

    @staticmethod
    def get_all_destinations():
        destination_models = DestinationRepository.find_all()
        destination_dtos = [DestinationSchema.map_destination_to_dto(model) for model in destination_models]
        for destination_dto in destination_dtos:
            related_reservations = ReservationRepository.find_by_destinationId(destination_dto.id)
            total_reservation_spots = sum([reservation.reserved_spots for reservation in related_reservations])
            destination_dto.available_spots -= total_reservation_spots
        return destination_dtos

    @staticmethod
    def get_all_destinations_with_offers():
        destination_models = DestinationRepository.find_all_destinations_with_offers()
        destination_dtos = [DestinationSchema.map_destination_to_dto(model) for model in destination_models]
        for destination_dto in destination_dtos:
            related_reservations = ReservationRepository.find_by_destinationId(destination_dto.id)
            total_reservation_spots = sum([reservation.reserved_spots for reservation in related_reservations])
            destination_dto.available_spots -= total_reservation_spots
        return destination_dtos

    @staticmethod
    def delete_destination(uid):
        destination_model = DestinationRepository.find_by_id(uid)
        if not destination_model:
            raise ValueError("Destination with this id does not exist")
        DestinationRepository.delete_destination(destination_model)
