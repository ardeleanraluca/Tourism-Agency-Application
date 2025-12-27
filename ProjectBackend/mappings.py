from marshmallow_sqlalchemy import SQLAlchemyAutoSchema

from dtos.destination_dto import DestinationDTO
from dtos.reservation_dto import ReservationDTO
from dtos.user_dto import UserDTO
from models import User, Destination, Reservation


class UserSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = User

    @staticmethod
    def map_user_to_dto(user):
        return UserDTO(
            id=user.id,
            name=user.name,
            email=user.email,
            password=user.password,
            role=user.role
        )

    @staticmethod
    def map_dto_to_user(dto):
        return User(
            id=dto.id,
            name=dto.name,
            email=dto.email,
            password=dto.password,
            role=dto.role
        )


class DestinationSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Destination

    @staticmethod
    def map_destination_to_dto(destination):
        return DestinationDTO(
            id=destination.id,
            location=destination.location,
            price_per_night=destination.price_per_night,
            available_spots=destination.available_spots,
            discount=destination.discount,
            start_date=destination.start_date,
            end_date=destination.end_date,
            description=destination.description,
            image=destination.image,
            imageName=destination.imageName
        )

    @staticmethod
    def map_dto_to_destination(dto):
        return Destination(
            id=dto.id,
            location=dto.location,
            price_per_night=dto.price_per_night,
            available_spots=dto.available_spots,
            discount=dto.discount,
            start_date=dto.start_date,
            end_date=dto.end_date,
            description=dto.description,
            image=dto.image,
            imageName=dto.imageName
        )


class ReservationSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Reservation

    @staticmethod
    def map_reservation_to_dto(reservation):
        return ReservationDTO(
            id=reservation.id,
            reservation_date=reservation.reservation_date,
            total_price=reservation.total_price,
            reserved_spots=reservation.reserved_spots,
            start_date=reservation.start_date,
            end_date=reservation.end_date,
            destination_id=reservation.destination_id,
            user_id=reservation.user_id,
            user=UserSchema.map_user_to_dto(reservation.user)
        )

    @staticmethod
    def map_dto_to_reservation(dto):
        return Reservation(
            id=dto.id,
            reservation_date=dto.reservation_date,
            total_price=dto.total_price,
            reserved_spots=dto.reserved_spots,
            start_date=dto.start_date,
            end_date=dto.end_date,
            destination_id=dto.destination_id,
            user_id=dto.user_id
        )
