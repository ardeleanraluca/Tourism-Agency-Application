class DestinationDTO:
    def __init__(self, id, location, price_per_night, available_spots, discount, start_date, end_date, description,
                 image, imageName):
        self.id = id
        self.location = location
        self.price_per_night = price_per_night
        self.available_spots = available_spots
        self.discount = discount
        self.start_date = start_date
        self.end_date = end_date
        self.description = description
        self.image = image
        self.imageName = imageName

    @staticmethod
    def from_json(json_data):
        return DestinationDTO(
            id=json_data.get('id'),
            location=json_data.get('location'),
            price_per_night=json_data.get('price_per_night'),
            available_spots=json_data.get('available_spots'),
            discount=json_data.get('discount'),
            start_date=json_data.get('start_date'),
            end_date=json_data.get('end_date'),
            description=json_data.get('description'),
            image=json_data.get('image'),
            imageName=json_data.get('imageName')
        )

    def to_json(self):
        json_data = {
            'id': self.id,
            'location': self.location,
            'price_per_night': self.price_per_night,
            'available_spots': self.available_spots,
            'discount': self.discount,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'description': self.description,
            'image': self.image,
            'imageName': self.imageName
        }
        return json_data

    def decode_image(self):
        if isinstance(self.image, bytes):
            self.image = self.image.decode('utf-8')
