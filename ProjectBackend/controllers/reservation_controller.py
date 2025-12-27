from datetime import timedelta, datetime

from flask import Blueprint, request, jsonify

from dtos.reservation_dto import ReservationDTO
from services.reservation_service import ReservationService

reservation_blueprint = Blueprint('reservations', __name__, url_prefix='/reservations')


@reservation_blueprint.route('/create', methods=['POST'])
def create_destination():
    reservation_dto = ReservationDTO.from_json(request.json)
    reservation_dto.start_date = (
            datetime.fromisoformat(reservation_dto.start_date[:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')
    reservation_dto.end_date = (
            datetime.fromisoformat(reservation_dto.end_date[:-1]) + timedelta(days=1)).strftime(
        '%Y-%m-%dT%H:%M:%S.%fZ')
    try:
        reservation = ReservationService.create_reservation(reservation_dto)
        return jsonify({"message": "Reservation created successfully", "reservation_id": reservation.id}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 400


@reservation_blueprint.route('/all/<uuid:destination_id>', methods=['GET'])
def get_all_reservation_by_destinationId(destination_id):
    try:
        reservations = ReservationService.get_all_reservations_by_destinationId(destination_id)
        return jsonify([ReservationDTO.to_json(r) for r in reservations]), 200
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
