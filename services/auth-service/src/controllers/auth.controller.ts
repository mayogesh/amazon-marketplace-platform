import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { User, ApiResponse } from '@amazon-marketplace/shared-types';
import { userService } from '../services/user.service';
import { authService } from '../services/auth.service';
import { createSuccessResponse, createErrorResponse } from '../utils/response.util';

interface AuthRequest extends Request {
  user?: User;
}

class AuthController {
  // Register new user
  register = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json(createErrorResponse(
          'VALIDATION_ERROR',
          'Invalid input data',
          errors.array().map(err => ({
            field: err.type,
            message: err.msg
          }))
        ));
        return;
      }

      const { email, password, firstName, lastName, phone } = req.body;

      // Check if user already exists
      const existingUser = await userService.findByEmail(email);
      if (existingUser) {
        res.status(409).json(createErrorResponse(
          'USER_EXISTS',
          'User with this email already exists'
        ));
        return;
      }

      // Create new user
      const user = await userService.create({
        email,
        password,
        firstName,
        lastName,
        phone,
        roles: [{ id: '1', name: 'consumer', permissions: [] }]
      });

      // Generate tokens
      const tokens = await authService.generateTokens(user);

      const response: ApiResponse = createSuccessResponse({
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          isEmailVerified: user.isEmailVerified,
          roles: user.roles
        },
        tokens
      });

      res.status(201).json(response);
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to create user account'
      ));
    }
  };

  // Login user
  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json(createErrorResponse(
          'VALIDATION_ERROR',
          'Invalid input data',
          errors.array().map(err => ({
            field: err.type,
            message: err.msg
          }))
        ));
        return;
      }

      const { email, password } = req.body;

      // Find user by email
      const user = await userService.findByEmail(email);
      if (!user) {
        res.status(401).json(createErrorResponse(
          'INVALID_CREDENTIALS',
          'Invalid email or password'
        ));
        return;
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        res.status(401).json(createErrorResponse(
          'INVALID_CREDENTIALS',
          'Invalid email or password'
        ));
        return;
      }

      // Generate tokens
      const tokens = await authService.generateTokens(user);

      const response: ApiResponse = createSuccessResponse({
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          isEmailVerified: user.isEmailVerified,
          roles: user.roles
        },
        tokens
      });

      res.json(response);
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to authenticate user'
      ));
    }
  };

  // Logout user
  logout = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (token) {
        await authService.revokeToken(token);
      }

      res.json(createSuccessResponse({ message: 'Logged out successfully' }));
    } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to logout user'
      ));
    }
  };

  // Refresh token
  refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json(createErrorResponse(
          'VALIDATION_ERROR',
          'Refresh token is required'
        ));
        return;
      }

      const tokens = await authService.refreshTokens(refreshToken);
      res.json(createSuccessResponse(tokens));
    } catch (error) {
      console.error('Refresh token error:', error);
      res.status(401).json(createErrorResponse(
        'INVALID_REFRESH_TOKEN',
        'Invalid or expired refresh token'
      ));
    }
  };

  // Get user profile
  getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json(createErrorResponse(
          'UNAUTHORIZED',
          'User not authenticated'
        ));
        return;
      }

      const user = await userService.findById(req.user.id);
      if (!user) {
        res.status(404).json(createErrorResponse(
          'USER_NOT_FOUND',
          'User not found'
        ));
        return;
      }

      res.json(createSuccessResponse({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        roles: user.roles,
        preferences: user.preferences,
        addresses: user.addresses,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }));
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to get user profile'
      ));
    }
  };

  // Update user profile
  updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json(createErrorResponse(
          'UNAUTHORIZED',
          'User not authenticated'
        ));
        return;
      }

      const { firstName, lastName, phone } = req.body;
      const updatedUser = await userService.update(req.user.id, {
        firstName,
        lastName,
        phone
      });

      res.json(createSuccessResponse({
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        phone: updatedUser.phone,
        isEmailVerified: updatedUser.isEmailVerified,
        isPhoneVerified: updatedUser.isPhoneVerified,
        roles: updatedUser.roles,
        preferences: updatedUser.preferences,
        updatedAt: updatedUser.updatedAt
      }));
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to update user profile'
      ));
    }
  };

  // Change password
  changePassword = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json(createErrorResponse(
          'UNAUTHORIZED',
          'User not authenticated'
        ));
        return;
      }

      const { currentPassword, newPassword } = req.body;

      // Verify current password
      const user = await userService.findById(req.user.id);
      if (!user) {
        res.status(404).json(createErrorResponse(
          'USER_NOT_FOUND',
          'User not found'
        ));
        return;
      }

      const isValidPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isValidPassword) {
        res.status(400).json(createErrorResponse(
          'INVALID_PASSWORD',
          'Current password is incorrect'
        ));
        return;
      }

      // Update password
      await userService.updatePassword(req.user.id, newPassword);

      res.json(createSuccessResponse({ message: 'Password updated successfully' }));
    } catch (error) {
      console.error('Change password error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to change password'
      ));
    }
  };

  // Forgot password
  forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body;

      const user = await userService.findByEmail(email);
      if (!user) {
        // Don't reveal if user exists or not
        res.json(createSuccessResponse({ 
          message: 'If the email exists, a reset link has been sent' 
        }));
        return;
      }

      await authService.sendPasswordResetEmail(user);
      res.json(createSuccessResponse({ 
        message: 'If the email exists, a reset link has been sent' 
      }));
    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to process password reset request'
      ));
    }
  };

  // Reset password
  resetPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { token, password } = req.body;

      const isValidToken = await authService.verifyPasswordResetToken(token);
      if (!isValidToken) {
        res.status(400).json(createErrorResponse(
          'INVALID_TOKEN',
          'Invalid or expired reset token'
        ));
        return;
      }

      await authService.resetPassword(token, password);
      res.json(createSuccessResponse({ 
        message: 'Password reset successfully' 
      }));
    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to reset password'
      ));
    }
  };

  // Verify email
  verifyEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { token } = req.body;

      const isValidToken = await authService.verifyEmailToken(token);
      if (!isValidToken) {
        res.status(400).json(createErrorResponse(
          'INVALID_TOKEN',
          'Invalid or expired verification token'
        ));
        return;
      }

      await authService.verifyEmail(token);
      res.json(createSuccessResponse({ 
        message: 'Email verified successfully' 
      }));
    } catch (error) {
      console.error('Verify email error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to verify email'
      ));
    }
  };

  // Resend verification email
  resendVerification = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body;

      const user = await userService.findByEmail(email);
      if (!user) {
        res.status(404).json(createErrorResponse(
          'USER_NOT_FOUND',
          'User not found'
        ));
        return;
      }

      if (user.isEmailVerified) {
        res.status(400).json(createErrorResponse(
          'EMAIL_ALREADY_VERIFIED',
          'Email is already verified'
        ));
        return;
      }

      await authService.sendVerificationEmail(user);
      res.json(createSuccessResponse({ 
        message: 'Verification email sent' 
      }));
    } catch (error) {
      console.error('Resend verification error:', error);
      res.status(500).json(createErrorResponse(
        'INTERNAL_ERROR',
        'Failed to send verification email'
      ));
    }
  };
}

export const authController = new AuthController();
