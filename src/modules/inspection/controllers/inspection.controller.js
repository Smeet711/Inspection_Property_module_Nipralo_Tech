import Inspection from "../models/inspection.model.js";
import InspectionItem from "../models/inspectionItem.model.js";
import {
  calculateInspectionScore,
  checkDuplicateSubmission,
} from "../services/inspection.service.js";



export const createInspection = async (req, res) => {
  try {
    const { propertyId, assignedTo, assignedRole } = req.body;

    const inspection = await Inspection.create({
      propertyId,
      companyId: req.user.companyId,
      createdBy: req.user._id,
      assignedTo,
      assignedRole,
      status: "assigned",
    });

    res.status(201).json({
      success: true,
      message: "Inspection created",
      data: inspection,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const startInspection = async (req, res) => {
  try {
    const inspection = await Inspection.findById(req.params.id);

    if (!inspection)
      return res.status(404).json({ success: false, error: "Not found" });

    inspection.status = "in_progress";
    inspection.startedAt = new Date();

    await inspection.save();

    res.json({ success: true, data: inspection });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};



export const submitInspection = async (req, res) => {
  try {
    const { items } = req.body;
    const inspectionId = req.params.id;

    // 🔥 Duplicate check (offline handling)
    const isDuplicate = await checkDuplicateSubmission(inspectionId);

    if (isDuplicate) {
      return res.status(409).json({
        success: false,
        error: "Inspection already submitted",
      });
    }

    // Save items
    await InspectionItem.insertMany(
      items?.map((item) => ({
        ...item,
        inspectionId,
      }))
    );

    // Calculate score
    const score = calculateInspectionScore(items);

    const inspection = await Inspection.findByIdAndUpdate(
      inspectionId,
      {
        status: "submitted",
        overallScore: score,
        submittedAt: new Date(),
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Inspection submitted",
      data: inspection,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const generateReport = async (req, res) => {
  try {
    const inspection = await Inspection.findById(req.params.id);

    if (!inspection)
      return res.status(404).json({ success: false, error: "Not found" });

    inspection.status = "report_generated";
    inspection.reportUrl = `https://report.com/${inspection._id}`;

    await inspection.save();

    res.json({
      success: true,
      message: "Report generated",
      data: inspection,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};