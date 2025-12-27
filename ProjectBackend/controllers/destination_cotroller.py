import base64
import json
from datetime import timedelta, datetime

from flask import Blueprint, request, jsonify

from dtos.destination_dto import DestinationDTO
from services.destination_service import DestinationService

destination_blueprint = Blueprint('destination', __name__, url_prefix='/destination')


@destination_blueprint.route('/create', methods=['POST'])
def create_destination():
    destination_data = json.loads(dict(request.form)['destination'])
    destination_image = request.files['image']

    image_data = destination_image.read()
    image_base64 = base64.b64encode(image_data)

    destination_dto = {**destination_data, 'discount': (int)(destination_data.get('discount')) / 100,
                       'imageName': destination_image.filename, 'image': image_base64}

    destination_dto['start_date'] = (
            datetime.fromisoformat(destination_dto['start_date'][:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')
    destination_dto['end_date'] = (
            datetime.fromisoformat(destination_dto['end_date'][:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')

    try:
        DestinationService.create_destination(destination_dto)
        return jsonify({"message": "Destination added successfully"}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@destination_blueprint.route('/update/<uuid:destination_id>', methods=['PUT'])
def update_destination(destination_id):
    destination_data = json.loads(dict(request.form)['destination'])
    destination_image = request.files['image']

    image_data = destination_image.read()
    image_base64 = base64.b64encode(image_data)

    destination_dto_json = {**destination_data, 'discount': (int)(destination_data.get('discount')) / 100,
                            'imageName': destination_image.filename, 'image': image_base64}
    destination_dto = DestinationDTO.from_json(destination_dto_json)

    destination_dto.start_date = (
            datetime.fromisoformat(destination_dto.start_date[:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')
    destination_dto.end_date = (
            datetime.fromisoformat(destination_dto.end_date[:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')

    try:
        DestinationService.update_destination(destination_id, destination_dto)
        return jsonify({"message": "Destination updated successfully"}), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@destination_blueprint.route('/delete/<uuid:destination_id>', methods=['DELETE'])
def delete_destination(destination_id):
    try:
        DestinationService.delete_destination(destination_id)
        return jsonify({"message": "Destination deleted successfully"}), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@destination_blueprint.route('/all', methods=['GET'])
def get_all_destinations():
    try:
        destinations = DestinationService.get_all_destinations()
        for destination in destinations:
            destination.decode_image()

        return jsonify([DestinationDTO.to_json(d) for d in destinations]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@destination_blueprint.route('/all-offers', methods=['GET'])
def get_all_destinations_with_offers():
    try:
        destinations = DestinationService.get_all_destinations_with_offers()

        for destination in destinations:
            destination.decode_image()

        return jsonify([DestinationDTO.to_json(d) for d in destinations]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
