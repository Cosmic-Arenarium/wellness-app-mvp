/**
 * Shared data types for the wellness app.
 *
 * Numeric user inputs (calories, weight, reps) are stored as strings so the
 * TextInputs can be empty / partially typed without fighting controlled state.
 * Use `Number(value) || 0` when you need them as numbers (e.g. totals).
 */

export interface CalorieEntry {
  id: string;
  name: string;
  calories: string;
}

export interface ExerciseSet {
  id: string;
  weight: string;
  reps: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: ExerciseSet[];
}
