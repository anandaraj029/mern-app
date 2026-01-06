// middleware/logger.js
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Create a write stream (in append mode)
const accessLogStream = fs.createWriteStream(
    path.join(logsDir, 'access.log'),
    { flags: 'a' }
);

// Custom token for response time coloring
morgan.token('colored-status', (req, res) => {
    const status = res.statusCode;
    const color = status >= 500 ? 31 // red
        : status >= 400 ? 33 // yellow
            : status >= 300 ? 36 // cyan
                : status >= 200 ? 32 // green
                    : 0; // no color
    return `\x1b[${color}m${status}\x1b[0m`;
});

// Custom format for development
const devFormat = ':method :url :colored-status :response-time ms - :res[content-length]';

// Custom format for production (more detailed)
const prodFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms';

// Setup logger middleware
const setupLogger = (app) => {
    if (process.env.NODE_ENV === 'development') {
        // Console logging in development
        app.use(morgan(devFormat));
    } else {
        // File logging in production
        app.use(morgan(prodFormat, { stream: accessLogStream }));
    }
};

// Custom request logger
const requestLogger = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const log = {
            timestamp: new Date().toISOString(),
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            duration: `${duration}ms`,
            ip: req.ip,
            userAgent: req.get('user-agent')
        };

        if (process.env.NODE_ENV === 'development') {
            console.log('📝 Request:', JSON.stringify(log, null, 2));
        }
    });

    next();
};

module.exports = {
    setupLogger,
    requestLogger
};