import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRole } from '../types'; // Assuming you saved the ER schemas here

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, role } = req.body;

    // 1. Validation (Ensure required fields are sent from the frontend)
    if (!email || !password || !role) {
      res.status(400).json({ message: 'Email, password, and role are required.' });
      return;
    }

    // 2. Check if user already exists in DB (Mocked for now until DB is connected)
    const existingUser = false; // We will replace this with a real DB query later
    if (existingUser) {
      res.status(409).json({ message: 'User already exists with this email.' });
      return;
    }

    // 3. Hash the Password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 4. Save to Database (Mocked)
    const newUser = {
      id: 'uuid-1234-5678',
      email,
      passwordHash: hashedPassword,
      role: role as UserRole,
      isKycVerified: false,
    };

    // 5. Generate JSON Web Token (JWT)
    const token = jwt.sign(
      { userId: newUser.id, role: newUser.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' } // Keeps them logged in for 7 days
    );

    // 6. Send the clean response back to the frontend
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      }
    });

  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Add this below registerUser in authController.ts

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Validation
    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    // 2. Fetch User from Database (Mocked for now)
    // In production, we will query PostgreSQL here: const user = await User.findOne({ email })
    const mockUserInDB = {
      id: 'uuid-1234-5678',
      email: 'test@educreed.com',
      passwordHash: await bcrypt.hash('password123', 10), // Mocked hashed password
      role: 'STUDENT',
    };

    if (email !== mockUserInDB.email) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }

    // 3. Verify Password
    const isPasswordValid = await bcrypt.compare(password, mockUserInDB.passwordHash);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return;
    }

    // 4. Generate JSON Web Token (JWT)
    const token = jwt.sign(
      { userId: mockUserInDB.id, role: mockUserInDB.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    // 5. Send Success Response
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: mockUserInDB.id,
        email: mockUserInDB.email,
        role: mockUserInDB.role,
      }
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};