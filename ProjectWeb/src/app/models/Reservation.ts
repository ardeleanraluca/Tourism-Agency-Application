import {User} from "./User";

export interface Reservation {
  id?: string,
  reservation_date?: Date,
  start_date?: Date,
  end_date?: Date,
  reserved_spots?: number,
  total_price?: number,
  destination_id?: string
  user_id?: string,
  user?: User
}
