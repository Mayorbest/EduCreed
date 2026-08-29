import { Request, Response } from 'express';
// In a real environment, we import the Prisma client we generated
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

export const logIncident = async (req: Request, res: Response): Promise<void> => {
  try {
    // 1. Extract the quick-data sent from the Teacher's Dashboard
    const { studentId, reporterId, classId, category, description } = req.body;

    // 2. Validate that we have the essential data
    if (!studentId || !reporterId || !category) {
      res.status(400).json({ error: "Missing required fields. Please provide studentId, reporterId, and category." });
      return;
    }

    // 3. AI / Logic Engine: Calculate Risk Severity based on Category
    let riskIncrease = 0;
    let immediateIntervention = false;

    switch (category.toLowerCase()) {
      case 'violence':
      case 'sexual indiscipline':
        riskIncrease = 4.0;
        immediateIntervention = true; // Alerts Therapist/Principal immediately
        break;
      case 'truancy':
      case 'cheating':
      case 'vandalism':
        riskIncrease = 2.5;
        break;
      case 'disruption':
        riskIncrease = 1.0;
        break;
      case 'excellence': // Positive reinforcement is also tracked!
      case 'leadership':
        riskIncrease = -1.5; // Lowers the risk score
        break;
      default:
        riskIncrease = 0.5;
    }

    /* // 4. DATABASE ACTION (Commented out until we connect the live database)
    // A. Save the log
    const newLog = await prisma.behaviorLog.create({
      data: { studentId, reporterId, classId, category, description }
    });

    // B. Update the Student's Total Risk Score
    const updatedStudent = await prisma.studentProfile.update({
      where: { id: studentId },
      data: { riskScore: { increment: riskIncrease } }
    });

    // C. Intervention Trigger
    if (updatedStudent.riskScore >= 7.0 || immediateIntervention) {
      // triggerNotificationService(updatedStudent.therapistId, studentId, category);
      console.log(`[ALERT] Critical threshold reached for Student ${studentId}. Notifying Therapist.`);
    }
    */

    // 5. Send Success Message back to the Teacher's App instantly
    console.log(`[EduCreed Engine] Logged ${category} for Student ${studentId}. Risk adjusted by ${riskIncrease}.`);
    
    res.status(201).json({ 
      message: "Incident logged successfully.", 
      riskAdjustment: riskIncrease,
      alertTriggered: immediateIntervention 
    });

  } catch (error) {
    console.error("[EduCreed Error] Failed to log behavior:", error);
    res.status(500).json({ error: "Internal server error." });
  }
};