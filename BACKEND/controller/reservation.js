import { Reservation } from "../models/reservationschema.js";

export const createReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.create(req.body);

    res.status(201).json({
      success: true,
      reservation,
    });
  } catch (error) {
    next(error);
  }
};
