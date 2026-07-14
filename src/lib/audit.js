import db from './db';

/**
 * Log an immutable action in the audit logs
 * @param {Request} req The Next.js request object (optional, for headers)
 * @param {Object} user Current user object
 * @param {string} action Log action type (e.g. CREATE_CANDIDATE, UPDATE_STATUS)
 * @param {string} details Description of the action
 * @param {Object} oldValue Previous object state before write (optional)
 * @param {Object} newValue New object state after write (optional)
 */
export async function logAction(req, user, action, details, oldValue = null, newValue = null) {
  let ip = '127.0.0.1';
  let userAgent = 'Node/NextJS';

  if (req && req.headers) {
    ip = req.headers.get('x-forwarded-for') || ip;
    userAgent = req.headers.get('user-agent') || userAgent;
  }

  const logEntry = {
    userId: user?.id || 'system',
    userName: user?.name || 'System / Guest',
    userRole: user?.role || 'Guest',
    action,
    details,
    timestamp: new Date().toISOString(),
    ip,
    userAgent,
    oldValue: oldValue ? JSON.stringify(oldValue) : null,
    newValue: newValue ? JSON.stringify(newValue) : null
  };

  try {
    await db.auditLogs.create(logEntry);
  } catch (err) {
    console.error('Failed to write audit log:', err);
  }
}
