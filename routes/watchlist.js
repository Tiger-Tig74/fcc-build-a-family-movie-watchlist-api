import express from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";
import {
  getWatchlist,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../utils/db.js";

const router = express.Router();

const parseId = (val) => (/^\d+$/.test(val) ? Number(val) : val);

router.get("/:userId", authenticate, (req, res) => {
  const watchlist = getWatchlist(parseId(req.params.userId));
  if (!watchlist) {
    return res.status(404).json({ error: "User not found." });
  }
  res.status(200).json(watchlist);
});

router.post("/:userId/movies", authenticate, authorizeModification, (req, res) => {
  const movie = addMovie(parseId(req.params.userId), req.body);
  if (!movie) {
    return res.status(404).json({ error: "User not found." });
  }
  res.status(201).json(movie);
});

router.put(
  "/:userId/movies/:movieId",
  authenticate,
  authorizeModification,
  (req, res) => {
    const updated = updateMovie(
      parseId(req.params.userId),
      parseId(req.params.movieId),
      req.body
    );
    if (!updated) {
      return res.status(404).json({ error: "Movie or user not found." });
    }
    res.status(200).json(updated);
  }
);

router.delete(
  "/:userId/movies/:movieId",
  authenticate,
  authorizeModification,
  (req, res) => {
    const deleted = deleteMovie(
      parseId(req.params.userId),
      parseId(req.params.movieId)
    );
    if (!deleted) {
      return res.status(404).json({ error: "Movie or user not found." });
    }
    res.status(200).json({ message: "Movie deleted." });
  }
);

export default router;