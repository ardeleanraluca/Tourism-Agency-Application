from dtos.user_dto import UserDTO


class ReservationDTO:
    def __init__(self, id, reservation_date, total_price, reserved_spots, start_date, end_date, destination_id, user_id,
                 user: UserDTO = None):
        self.id = id
        self.reservation_date = reservation_date
        self.total_price = total_price
        self.reserved_spots = reserved_spots
        self.start_date = start_date
        self.end_date = end_date
        self.destination_id = destination_id
        self.user_id = user_id
        self.user = user

    @staticmethod
    def from_json(json_data):
        return ReservationDTO(
            id=json_data.get('id'),
            reservation_date=json_data.get('reservation_date'),
            total_price=json_data.get('total_price'),
            reserved_spots=json_data.get('reserved_spots'),
            start_date=json_data.get('start_date'),
            end_date=json_data.get('end_date'),
            destination_id=json_data.get('destination_id'),
            user_id=json_data.get('user_id')
        )

    def to_json(self):
        json_data = {
            'id': self.id,
            'reservation_date': self.reservation_date,
            'total_price': self.total_price,
            'reserved_spots': self.reserved_spots,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'destination_id': self.destination_id,
            'user_id': self.user_id,
            'user': self.user.to_json()
        }
        return json_data
