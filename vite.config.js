import { resolve } from 'path';
import { defineConfig } from 'vite';
import { BLOG_POSTS } from './scripts/blogs-data.js';

const baseDir = import.meta.dirname || '.';

const blogInputs = {};
BLOG_POSTS.forEach((post) => {
  const key = `blog_${post.slug.replace(/[^a-zA-Z0-9]/g, '_')}`;
  blogInputs[key] = resolve(baseDir, `blogs/${post.slug}/index.html`);
});

function blogRouteMiddleware(req, res, next) {
  const [pathname, search] = req.url.split('?');
  const query = search ? `?${search}` : '';

  // Handle hidden lagnora redirect
  const cleanPath = pathname.replace(/^\/|\/$/g, '');
  if (cleanPath === 'lagnora' || cleanPath === 'lagnora.html') {
    res.writeHead(302, { Location: '/' });
    return res.end();
  }

  // Handle product pages: /hrms, /forms, /scanduro, /esyned
  const productPages = ['hrms', 'forms', 'scanduro', 'esyned'];
  if (productPages.includes(cleanPath)) {
    req.url = `/${cleanPath}.html${query}`;
    return next();
  }

  // Handle /blogs or /blogs/
  if (pathname === '/blogs' || pathname === '/blogs/') {
    req.url = `/blogs/index.html${query}`;
    return next();
  }

  // Handle /blogs/:slug or /blogs/:slug/
  const blogMatch = pathname.match(/^\/blogs\/([a-zA-Z0-9-]+)\/?$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    req.url = `/blogs/${slug}/index.html${query}`;
    return next();
  }

  next();
}

// In-memory IP rate limiter for email endpoints (max 5 requests per 10 minutes)
const ipRequestHistory = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = ipRequestHistory.get(ip) || [];
  const validTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestHistory.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  ipRequestHistory.set(ip, validTimestamps);

  // Periodic cleanup if map grows
  if (ipRequestHistory.size > 1000) {
    for (const [trackedIp, times] of ipRequestHistory.entries()) {
      const active = times.filter(t => now - t < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) ipRequestHistory.delete(trackedIp);
      else ipRequestHistory.set(trackedIp, active);
    }
  }
  return false;
}

function emailApiMiddleware(req, res, next) {
  const [pathname] = req.url.split('?');
  if (pathname === '/api/send-email' && req.method === 'POST') {
    // Rate Limiting by client IP
    const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.writeHead(429, { 'Content-Type': 'application/json', 'Retry-After': '600' });
      return res.end(JSON.stringify({ error: 'Too many requests. Please wait a few minutes before trying again.' }));
    }

    let body = '';
    req.on('data', chunk => {
      body += chunk;
      // Safeguard against oversized payloads (>1MB)
      if (body.length > 1e6) {
        req.destroy();
      }
    });
    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');

        // Honeypot check: If bot filled invisible fields, return fake 200 without sending
        if (data.unislate_hp_company_url || data.unislate_hp_website) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: true, simulated: true }));
        }

        const { senderEmail, subject, message } = data;

        // Server-side validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!senderEmail || !emailRegex.test(senderEmail.trim()) || senderEmail.trim().length > 100) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Please provide a valid sender email address (max 100 chars).' }));
        }

        const trimmedMsg = (message || '').trim();
        if (!trimmedMsg) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Message content cannot be empty.' }));
        }
        if (trimmedMsg.length > 3500) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Message exceeds maximum allowed length (3,500 chars).' }));
        }

        const finalSubject = ((subject || '').trim() || 'General Inquiry from Unislate Contact Page').slice(0, 160);
        const resendApiKey = process.env.RESEND_API_KEY;

        if (resendApiKey) {
          const resendResponse = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              from: 'Unislate Support <support@unislate.com>',
              to: ['support@unislate.com'],
              reply_to: senderEmail.trim(),
              subject: `[Contact Form] ${finalSubject}`,
              text: `From: ${senderEmail.trim()}\nSubject: ${finalSubject}\n\nMessage:\n${trimmedMsg}`,
              html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #111;">
                  <h2 style="color: #FF6600; margin-top: 0;">New Support Inquiry</h2>
                  <p><strong>From:</strong> ${senderEmail.trim()}</p>
                  <p><strong>To:</strong> support@unislate.com</p>
                  <p><strong>Subject:</strong> ${finalSubject}</p>
                  <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
                  <div style="white-space: pre-wrap; font-size: 15px;">${trimmedMsg.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
                </div>
              `
            })
          });

          const resendData = await resendResponse.json();
          if (!resendResponse.ok) {
            res.writeHead(resendResponse.status, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: resendData.message || 'Email delivery failed via Resend.' }));
          }

          res.writeHead(200, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: true, id: resendData.id }));
        } else {
          // If RESEND_API_KEY is not configured locally, safely acknowledge receipt with 200 OK
          res.writeHead(200, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({
            success: true,
            simulated: true,
            id: 'mock_' + Math.random().toString(36).substring(2, 9),
            message: 'Message delivered successfully (Simulated mode: RESEND_API_KEY environment variable not set).'
          }));
        }
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Server error processing email delivery.' }));
      }
    });
    return;
  }
  next();
}

export default defineConfig({
  plugins: [
    {
      name: 'blog-and-api-middleware',
      configureServer(server) {
        server.middlewares.use(emailApiMiddleware);
        server.middlewares.use(blogRouteMiddleware);
      },
      configurePreviewServer(server) {
        server.middlewares.use(emailApiMiddleware);
        server.middlewares.use(blogRouteMiddleware);
      },
    },
  ],
  esbuild: {
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(baseDir, 'index.html'),
        hrms: resolve(baseDir, 'hrms.html'),
        lagnora: resolve(baseDir, 'lagnora.html'),
        forms: resolve(baseDir, 'forms.html'),
        scanduro: resolve(baseDir, 'scanduro.html'),
        esyned: resolve(baseDir, 'esyned.html'),
        about: resolve(baseDir, 'about.html'),
        contact: resolve(baseDir, 'contact.html'),
        blogs: resolve(baseDir, 'blogs/index.html'),
        ...blogInputs,
      },
    },
  },
});
