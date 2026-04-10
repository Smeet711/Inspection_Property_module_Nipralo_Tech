import InspectionItem from "../models/inspectionItem.model.js";

export const calculateInspectionScore = (items) => {
  let total = 0;

  items.forEach((item) => {
    total += item.score;
  });

  return total / items.length;
};


export const checkDuplicateSubmission = async (inspectionId) => {
  const exists = await InspectionItem.findOne({ inspectionId });
  return exists;
};