# Security Updates - 2025

## Overview

This document outlines the security updates implemented in the AgriTech project as of November 2025, following industry best practices and addressing known vulnerabilities.

---

## Critical Security Fixes

### 1. Mongoose Vulnerabilities (CVE-2024-53900, CVE-2025-23061)

**Issue:** Previous versions of Mongoose had NoSQL injection and Remote Code Execution (RCE) vulnerabilities.

**Fix:** Updated to Mongoose 8.9.5+

**Impact:** Prevents authentication bypass and remote code execution attacks.

**References:**
- CVE-2024-53900: NoSQL injection vulnerability
- CVE-2025-23061: Remote code execution vulnerability

### 2. CORS Misconfiguration

**Issue:** Server allowed all origins (`origin: "*"`), enabling Cross-Site Request Forgery (CSRF) attacks.

**Fix:** Restricted to specific allowed origins with whitelist:
- `http://127.0.0.1:5000`
- `http://localhost:5000`
- `http://127.0.0.1:5500`
- `http://localhost:5500`
- `http://127.0.0.1:5001`
- `http://localhost:5001`

**Impact:** Prevents cross-site request forgery attacks.

### 3. Missing Rate Limiting

**Issue:** No protection against brute force and DDoS attacks.

**Fix:** Implemented rate limiting on all API endpoints:
- **General API:** 100 requests per 15 minutes per IP
- **Authentication:** 5 attempts per 15 minutes per IP
- **Flask:** 200 requests per day, 50 per hour

**Impact:** Prevents abuse and resource exhaustion.

### 4. Dependency Vulnerabilities

**Issue:** Outdated packages with known security vulnerabilities:
- bcrypt version 6.0.0 (doesn't exist)
- Express 5.x (unstable beta)
- Werkzeug 2.3.7 (outdated)
- Various Python packages without version pinning

**Fix:** Updated all dependencies to latest stable versions with pinned versions.

**Impact:** Patches multiple CVEs across the stack.

### 5. Information Leakage

**Issue:** Error messages exposed stack traces and sensitive information in production.

**Fix:** Implemented environment-aware error handling:
- Development: Full error details for debugging
- Production: Generic error messages only

**Impact:** Prevents information disclosure attacks.

### 6. Missing HTTPS Enforcement

**Issue:** No HTTPS enforcement in production environments.

**Fix:** Added Flask-Talisman for automatic HTTPS enforcement and security headers in production.

**Impact:** Protects data in transit from eavesdropping and tampering.

---

## Security Best Practices Implemented

### 1. Input Validation and Sanitization
- All user inputs are validated and sanitized
- HTML tags removed
- Special characters escaped
- Length limits enforced (max 1000 characters)

### 2. Secure Headers
- **Helmet.js** (Node.js): Sets security headers automatically
- **Flask-Talisman** (Python): Enforces HTTPS and security headers
- Headers include: X-Content-Type-Options, X-Frame-Options, Content-Security-Policy, HSTS

### 3. Authentication Security
- Passwords hashed with bcrypt (cost factor 10+)
- JWT tokens for stateless authentication
- Secure session management
- HTTP-only cookies for sensitive data

### 4. Secret Management
- All secrets moved to environment variables
- `.env` files excluded from version control
- `.env.example` files provided as templates
- Instructions for generating secure secrets

### 5. Request Logging
- Morgan middleware logs all HTTP requests
- Helps with debugging and security auditing
- Structured logging format

### 6. Payload Size Limits
- JSON payload limited to 10MB
- Prevents memory exhaustion attacks

---

## Configuration Security

### Environment Variables

**Required Environment Variables:**

#### Root `.env`:
```env
FLASK_ENV=development|production
NODE_ENV=development|production
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:1b
OPENWEATHER_API_KEY=<your-key>
MONGO_URI=mongodb://localhost:27017/gecnargund
PORT=5001
JWT_SECRET=<secure-random-string>
SESSION_SECRET=<secure-random-string>
FIREBASE_API_KEY=<your-key>
FIREBASE_AUTH_DOMAIN=<your-domain>
FIREBASE_PROJECT_ID=<your-project-id>
FIREBASE_STORAGE_BUCKET=<your-bucket>
FIREBASE_MESSAGING_SENDER_ID=<your-sender-id>
FIREBASE_APP_ID=<your-app-id>
FIREBASE_MEASUREMENT_ID=<your-measurement-id>
```

#### Server `.env`:
```env
MONGO_URI=mongodb://localhost:27017/gecnargund
PORT=5001
JWT_SECRET=<secure-random-string>
SESSION_SECRET=<secure-random-string>
NODE_ENV=development|production
```

### Generating Secure Secrets

```bash
# Generate JWT and Session secrets
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Security Checklist

Before deploying to production:

- [ ] Copy `.env.example` to `.env` and fill in actual values
- [ ] Generate strong JWT and session secrets
- [ ] Replace all placeholder credentials
- [ ] Set `FLASK_ENV=production` and `NODE_ENV=production`
- [ ] Configure Firebase with actual credentials
- [ ] Update CORS allowed origins for production domains
- [ ] Enable HTTPS/TLS certificates
- [ ] Review and test rate limiting settings
- [ ] Deploy Firebase security rules
- [ ] Run security audit: `npm audit` and `pip-audit`
- [ ] Test authentication flows
- [ ] Verify error messages don't leak sensitive info
- [ ] Enable monitoring and logging
- [ ] Set up automated security scanning

---

## Maintenance Schedule

### Weekly
- Check for security advisories
- Review application logs for suspicious activity

### Monthly
- Run `npm audit` and fix vulnerabilities
- Run `pip-audit` and update packages
- Review access logs and rate limit effectiveness

### Quarterly
- Update dependencies to latest stable versions
- Review and update security policies
- Conduct security training for team

### Annually
- Full security audit
- Penetration testing
- Review and update disaster recovery plan

---

## Reporting Security Issues

If you discover a security vulnerability in this project:

1. **DO NOT** create a public GitHub issue
2. Email security details to: [Add your security contact email]
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours and work with you to address the issue.

---

## Additional Resources

- [OWASP Top 10 2025](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Flask Security Considerations](https://flask.palletsprojects.com/en/latest/security/)
- [MongoDB Security Checklist](https://www.mongodb.com/docs/manual/administration/security-checklist/)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

---

## Version History

**Version 2.0 - November 2025**
- Updated all dependencies to latest stable versions
- Fixed critical Mongoose CVEs
- Implemented rate limiting
- Added CORS restrictions
- Enhanced error handling
- Improved secret management
- Added comprehensive .gitignore

**Version 1.0 - Previous**
- Initial security implementation
- Basic Firebase security
- Environment variable support
