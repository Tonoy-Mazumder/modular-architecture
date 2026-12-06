import { body } from "express-validator";

export const createUserValidator= [

    body("name")
    .notEmpty()
    .withMessage("Name is required"),

    body("email")
    .notEmpty()
    .withMessage("Please provide a valid email"),

    body("age")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Age must be a positive number"),

]
   
