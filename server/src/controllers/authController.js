import bcrypt from 'bcryptjs';
import { clearAuthCookie, setAuthCookie, signToken } from '../middleware/auth.js';
import { isValidEmail } from '../middleware/validate.js';
import { User } from '../models/User.js';

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;
const DUMMY_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKxGhu6C4R1u5M3cN4P6wZ3uV9l7N2qQ7sW7e';

function resolveName(body = {}) {
  const candidates = [
    body.name,
    body.fullName,
    [body.firstName, body.lastName]
      .map((part) => (typeof part === 'string' ? part.trim() : ''))
      .filter(Boolean)
      .join(' '),
    body.username,
  ];

  for (const value of candidates) {
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }
  return '';
}

function resolveLoginEmail(body = {}) {
  const raw = body.email ?? body.username ?? '';
  return typeof raw === 'string' ? raw.trim().toLowerCase() : '';
}

export async function register(req, res, next) {
  try {
    const body = req.body || {};
    const name = resolveName(body);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const confirmPassword =
      body.confirmPassword !== undefined
        ? body.confirmPassword
        : body.passwordConfirm;
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const locale =
      typeof body.locale === 'string' && body.locale.trim()
        ? body.locale.trim().toLowerCase()
        : 'en-in';

    const errors = {};
    if (!name) {
      errors.name = 'Name is required.';
    } else if (name.length > 120) {
      errors.name = 'Name must be 120 characters or fewer.';
    }

    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (password.length > MAX_PASSWORD_LENGTH) {
      errors.password = `Password must be ${MAX_PASSWORD_LENGTH} characters or fewer.`;
    }

    if (confirmPassword !== undefined && String(confirmPassword) !== password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(errors).length > 0) {
      const firstMessage = Object.values(errors)[0];
      return res.status(400).json({
        success: false,
        message: firstMessage,
        errors,
        data: { errors },
      });
    }

    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
        errors: { email: 'An account with this email already exists.' },
        data: { errors: { email: 'An account with this email already exists.' } },
      });
    }

    const user = new User({
      name,
      email,
      company,
      locale,
      role: 'user',
      lastLoginAt: new Date(),
    });
    await user.setPassword(password);
    await user.save();

    const token = signToken(user);
    setAuthCookie(res, token);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      data: {
        token,
        email: user.email,
        user: user.toPublicJSON(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const body = req.body || {};
    const email = resolveLoginEmail(body);
    const password = typeof body.password === 'string' ? body.password : '';

    const errors = {};
    if (!email) {
      errors.email = 'Email is required.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    }

    if (Object.keys(errors).length > 0) {
      const firstMessage = Object.values(errors)[0];
      return res.status(400).json({
        success: false,
        message: firstMessage,
        errors,
        data: { errors },
      });
    }

    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !user.passwordHash) {
      await bcrypt.compare(password, DUMMY_HASH);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
        data: null,
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
        data: null,
      });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = signToken(user);
    setAuthCookie(res, token);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      data: {
        token,
        user: user.toPublicJSON(),
      },
    });
  } catch (error) {
    return next(error);
  }
}

export function logout(_req, res) {
  clearAuthCookie(res);
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
    data: null,
  });
}

export function getMe(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Authenticated user retrieved.',
    data: {
      user: req.user.toPublicJSON(),
    },
  });
}

export async function updateProfile(req, res, next) {
  try {
    const body = req.body || {};
    const nextName = resolveName(body);
    if (nextName) req.user.name = nextName;
    if (typeof body.company === 'string') req.user.company = body.company.trim();
    if (typeof body.locale === 'string' && body.locale.trim()) {
      req.user.locale = body.locale.trim().toLowerCase();
    }

    await req.user.save();
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: { user: req.user.toPublicJSON() },
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateLocale(req, res, next) {
  try {
    const locale = String(req.body?.locale || '').trim().toLowerCase();
    if (!locale) {
      return res.status(400).json({
        success: false,
        message: 'Locale is required.',
        data: null,
      });
    }

    req.user.locale = locale;
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Locale preference saved.',
      data: { user: req.user.toPublicJSON() },
    });
  } catch (error) {
    return next(error);
  }
}
