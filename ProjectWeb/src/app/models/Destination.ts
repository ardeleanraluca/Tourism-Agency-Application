import {FileHandle} from "./FileHandle";

export interface Destination {
  id?: string,
  imageName?: string,
  image?: any,
  location?: string,
  price_per_night?: number,
  period?: string,
  available_spots?: number,
  description?: string,
  discount?: number,
  start_date?: Date,
  end_date?: Date
}
