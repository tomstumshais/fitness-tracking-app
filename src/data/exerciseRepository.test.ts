import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { resetDatabaseForTests } from "./database.ts";
import {
  createCustomExercise,
  deleteCustomExercise,
  ExerciseNameExistsError,
  listExercises,
  updateCustomExercise,
} from "./exerciseRepository.ts";

describe("exercise repository", () => {
  beforeEach(resetDatabaseForTests);
  afterEach(resetDatabaseForTests);

  it("seeds the supported home-training exercises", async () => {
    const exercises = await listExercises();

    expect(exercises.length).toBeGreaterThan(40);
    expect(exercises).toEqual(expect.arrayContaining([
      expect.objectContaining({
        name: "Dumbbell Romanian Deadlift",
        equipment: "dumbbell",
      }),
      expect.objectContaining({
        name: "Dumbbell Bench Press",
        equipment: "dumbbell",
      }),
      expect.objectContaining({ name: "Dumbbell Fly", equipment: "dumbbell" }),
      expect.objectContaining({ name: "Push-Up", equipment: "bodyweight" }),
      expect.objectContaining({
        name: "Monster Walk with Band",
        equipment: "resistance-band",
      }),
      expect.objectContaining({ name: "Spider Curl", equipment: "dumbbell" }),
      expect.objectContaining({
        name: "EZ-Bar Biceps Curl",
        equipment: "barbell",
      }),
      expect.objectContaining({
        name: "EZ-Bar Reverse Curl",
        equipment: "barbell",
      }),
      expect.objectContaining({
        id: "predefined:ez-bar-skull-crusher",
        name: "EZ-Bar Skull Crusher",
        equipment: "barbell",
        muscleGroup: "arms",
      }),
      expect.objectContaining({
        name: "Dumbbell Single-Leg Standing Calf Raise",
        equipment: "dumbbell",
      }),
      expect.objectContaining({
        name: "Single-Leg Standing Calf Raise",
        equipment: "bodyweight",
      }),
      expect.objectContaining({
        name: "Mini Band Lateral Walk",
        equipment: "resistance-band",
      }),
      expect.objectContaining({
        name: "Lat Pulldown with Band",
        equipment: "resistance-band",
      }),
      expect.objectContaining({
        name: "Dumbbell Floor Y Raise",
        equipment: "dumbbell",
      }),
      expect.objectContaining({
        name: "Incline Dumbbell Y Raise",
        equipment: "dumbbell",
      }),
      expect.objectContaining({
        name: "Floor Y Raise",
        equipment: "bodyweight",
      }),
      expect.objectContaining({
        name: "Incline Y Raise",
        equipment: "bodyweight",
      }),
    ]));
    expect(
      exercises.every((item) =>
        ["dumbbell", "barbell", "resistance-band", "bodyweight"].includes(
          item.equipment,
        )
      ),
    ).toBe(true);
  });

  it("creates, updates and deletes a custom exercise", async () => {
    const created = await createCustomExercise({
      name: "  Dumbbell   Sumo Squat  ",
      equipment: "dumbbell",
      muscleGroup: "legs",
    });
    expect(created.name).toBe("Dumbbell Sumo Squat");

    const updated = await updateCustomExercise(created.id, {
      name: "Dumbbell Sumo Deadlift",
      equipment: "dumbbell",
      muscleGroup: "glutes",
    });
    expect(updated.id).toBe(created.id);
    expect(updated.muscleGroup).toBe("glutes");

    await deleteCustomExercise(created.id);
    expect(await listExercises()).not.toEqual(expect.arrayContaining([
      expect.objectContaining({ id: created.id }),
    ]));
  });

  it("prevents duplicate exercise names regardless of casing", async () => {
    await expect(createCustomExercise({
      name: "push-up",
      equipment: "bodyweight",
      muscleGroup: "chest",
    })).rejects.toBeInstanceOf(ExerciseNameExistsError);
  });
});
