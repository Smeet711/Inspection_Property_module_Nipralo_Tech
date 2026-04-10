import jwt from "jsonwebtoken";

console.log(
  jwt.sign(
    {
      _id: "user123",
      role: "property_manager",
      companyId: "company123"
    },
    "supersecret"
  )
);