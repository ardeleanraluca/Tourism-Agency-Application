from dtos.reservation_dto import ReservationDTO
from mappings import ReservationSchema
from repositories.reservation_repo import ReservationRepository


class ReservationService:
    @staticmethod
    def create_reservation(reservation_dto):
        reservation_model = ReservationSchema().map_dto_to_reservation(reservation_dto)
        reservation = ReservationRepository.create_reservation(reservation_model)
        return reservation

    @staticmethod
    def get_all_reservations_by_destinationId(destination_id):
        reservation_models = ReservationRepository.find_by_destinationId(destination_id)
        reservation_dtos = [ReservationSchema.map_reservation_to_dto(model) for model in reservation_models]
        return reservation_dtos
