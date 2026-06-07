import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { query } from '../config/db';
import { protect, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.resolve(__dirname, '../../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const fileExt = path.extname(file.originalname);
    const fileName = `${file.fieldname}-${Date.now()}${fileExt}`;
    cb(null, fileName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only images (jpeg, jpg, png) and documents (pdf, doc, docx) are allowed.'));
  },
});

// ==========================================
// 1. AUTHENTICATION ENDPOINTS
// ==========================================

// POST /api/auth/login
router.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    const result = await query('SELECT * FROM admin_users WHERE username = $1', [username]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET || 'supersecretjwtkeythatisrandom',
      { expiresIn: '24h' }
    );

    return res.json({ token, username: user.username });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// GET /api/auth/verify
router.get('/auth/verify', protect, (req: AuthenticatedRequest, res) => {
  return res.json({ ok: true, user: req.user });
});

// ==========================================
// 2. PROFILE ENDPOINTS
// ==========================================

// GET /api/profile
router.get('/profile', async (req, res) => {
  try {
    const result = await query('SELECT * FROM profile_info LIMIT 1');
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Profile not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Get Profile Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/profile
router.put('/profile', protect, async (req, res) => {
  const {
    name, professional_name, title, headline, bio_summary, bio_details,
    email, phone, location, resume_url, github, linkedin, email_link,
    stat_experience, stat_projects, stat_education, stat_company
  } = req.body;

  try {
    // Check if profile exists
    const check = await query('SELECT id FROM profile_info LIMIT 1');
    if (check.rows.length === 0) {
      // Create one if it does not exist
      await query(`
        INSERT INTO profile_info (
          name, professional_name, title, headline, bio_summary, bio_details,
          email, phone, location, resume_url, github, linkedin, email_link,
          stat_experience, stat_projects, stat_education, stat_company
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      `, [
        name, professional_name, title, headline, bio_summary, bio_details,
        email, phone, location, resume_url, github, linkedin, email_link,
        stat_experience, stat_projects, stat_education, stat_company
      ]);
    } else {
      // Update it
      const id = check.rows[0].id;
      await query(`
        UPDATE profile_info SET
          name = $1, professional_name = $2, title = $3, headline = $4, bio_summary = $5, bio_details = $6,
          email = $7, phone = $8, location = $9, resume_url = $10, github = $11, linkedin = $12, email_link = $13,
          stat_experience = $14, stat_projects = $15, stat_education = $16, stat_company = $17,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $18
      `, [
        name, professional_name, title, headline, bio_summary, bio_details,
        email, phone, location, resume_url, github, linkedin, email_link,
        stat_experience, stat_projects, stat_education, stat_company, id
      ]);
    }

    const updatedResult = await query('SELECT * FROM profile_info LIMIT 1');
    return res.json(updatedResult.rows[0]);
  } catch (error) {
    console.error('Update Profile Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 3. SKILLS ENDPOINTS
// ==========================================

// GET /api/skills
router.get('/skills', async (req, res) => {
  try {
    const result = await query('SELECT * FROM skills ORDER BY sort_order ASC, id ASC');
    return res.json(result.rows);
  } catch (error) {
    console.error('Get Skills Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/skills
router.post('/skills', protect, async (req, res) => {
  const { name, level, category, sort_order } = req.body;
  if (!name || !level || !category) {
    return res.status(400).json({ message: 'Name, level, and category are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO skills (name, level, category, sort_order)
      VALUES ($1, $2, $3, $4) RETURNING *
    `, [name, level, category, sort_order || 0]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Skill Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/skills/:id
router.put('/skills/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { name, level, category, sort_order } = req.body;

  try {
    const result = await query(`
      UPDATE skills SET name = $1, level = $2, category = $3, sort_order = $4
      WHERE id = $5 RETURNING *
    `, [name, level, category, sort_order, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Skill not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Skill Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/skills/:id
router.delete('/skills/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM skills WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Skill not found.' });
    }
    return res.json({ message: 'Skill deleted successfully.', skill: result.rows[0] });
  } catch (error) {
    console.error('Delete Skill Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 4. PROJECTS ENDPOINTS
// ==========================================

// GET /api/projects
router.get('/projects', async (req, res) => {
  try {
    const result = await query('SELECT * FROM projects ORDER BY sort_order ASC, year DESC');
    // Map database properties to frontend expected tags if necessary
    const mapped = result.rows.map(row => ({
      id: row.id,
      title: row.title,
      tag: row.tag,
      desc: row.desc_text, // Maps database desc_text to frontend desc
      year: row.year,
      role: row.role,
      tech: row.tech,
      details: row.details,
      live: row.live,
      repo: row.repo,
      imageUrl: row.image_url,
      problem: row.problem,
      value: row.value_text, // Maps database value_text to frontend value
      isFeatured: row.is_featured,
      sortOrder: row.sort_order
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('Get Projects Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/projects
router.post('/projects', protect, async (req, res) => {
  const {
    id, title, tag, desc, year, role, tech, details,
    live, repo, imageUrl, problem, value, isFeatured, sortOrder
  } = req.body;

  if (!id || !title || !tag || !desc) {
    return res.status(400).json({ message: 'ID, title, tag, and desc are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO projects (
        id, title, tag, desc_text, year, role, tech, details,
        live, repo, image_url, problem, value_text, is_featured, sort_order
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *
    `, [
      id, title, tag, desc, year || '', role || '',
      JSON.stringify(tech || []), JSON.stringify(details || []),
      live || '', repo || '', imageUrl || '', problem || '', value || '',
      isFeatured || false, sortOrder || 0
    ]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Project Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/projects/:id
router.put('/projects/:id', protect, async (req, res) => {
  const { id } = req.params;
  const {
    title, tag, desc, year, role, tech, details,
    live, repo, imageUrl, problem, value, isFeatured, sortOrder
  } = req.body;

  try {
    const result = await query(`
      UPDATE projects SET
        title = $1, tag = $2, desc_text = $3, year = $4, role = $5,
        tech = $6, details = $7, live = $8, repo = $9, image_url = $10,
        problem = $11, value_text = $12, is_featured = $13, sort_order = $14
      WHERE id = $15 RETURNING *
    `, [
      title, tag, desc, year, role,
      JSON.stringify(tech || []), JSON.stringify(details || []),
      live, repo, imageUrl, problem, value, isFeatured, sortOrder, id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Project Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/projects/:id
router.delete('/projects/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM projects WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    return res.json({ message: 'Project deleted successfully.' });
  } catch (error) {
    console.error('Delete Project Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 5. EXPERIENCE ENDPOINTS
// ==========================================

// GET /api/experience
router.get('/experience', async (req, res) => {
  try {
    const result = await query('SELECT * FROM experience ORDER BY sort_order ASC, id ASC');
    return res.json(result.rows);
  } catch (error) {
    console.error('Get Experience Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/experience
router.post('/experience', protect, async (req, res) => {
  const { role, company, duration, responsibilities, tech, sort_order } = req.body;
  if (!role || !company || !duration) {
    return res.status(400).json({ message: 'Role, company, and duration are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO experience (role, company, duration, responsibilities, tech, sort_order)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `, [
      role, company, duration,
      JSON.stringify(responsibilities || []),
      JSON.stringify(tech || []),
      sort_order || 0
    ]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Experience Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/experience/:id
router.put('/experience/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { role, company, duration, responsibilities, tech, sort_order } = req.body;

  try {
    const result = await query(`
      UPDATE experience SET
        role = $1, company = $2, duration = $3, responsibilities = $4, tech = $5, sort_order = $6
      WHERE id = $7 RETURNING *
    `, [
      role, company, duration,
      JSON.stringify(responsibilities || []),
      JSON.stringify(tech || []),
      sort_order, id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Experience entry not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Experience Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/experience/:id
router.delete('/experience/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM experience WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Experience entry not found.' });
    }
    return res.json({ message: 'Experience deleted successfully.' });
  } catch (error) {
    console.error('Delete Experience Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 6. EDUCATION ENDPOINTS
// ==========================================

// GET /api/education
router.get('/education', async (req, res) => {
  try {
    const result = await query('SELECT * FROM education ORDER BY sort_order ASC, id ASC');
    const mapped = result.rows.map(row => ({
      id: row.id,
      title: row.title,
      location: row.location,
      year: row.year,
      desc: row.desc_text, // Map desc_text to desc
      sortOrder: row.sort_order
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('Get Education Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/education
router.post('/education', protect, async (req, res) => {
  const { title, location, year, desc, sortOrder } = req.body;
  if (!title || !location || !year) {
    return res.status(400).json({ message: 'Title, location, and year are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO education (title, location, year, desc_text, sort_order)
      VALUES ($1, $2, $3, $4, $5) RETURNING *
    `, [title, location, year, desc || '', sortOrder || 0]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Education Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/education/:id
router.put('/education/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { title, location, year, desc, sortOrder } = req.body;

  try {
    const result = await query(`
      UPDATE education SET
        title = $1, location = $2, year = $3, desc_text = $4, sort_order = $5
      WHERE id = $6 RETURNING *
    `, [title, location, year, desc, sortOrder, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Education entry not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Education Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/education/:id
router.delete('/education/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM education WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Education entry not found.' });
    }
    return res.json({ message: 'Education deleted successfully.' });
  } catch (error) {
    console.error('Delete Education Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 7. BLOGS ENDPOINTS
// ==========================================

// GET /api/blogs
router.get('/blogs', async (req, res) => {
  try {
    const result = await query('SELECT * FROM blogs ORDER BY created_at DESC');
    const mapped = result.rows.map(row => ({
      id: row.id,
      title: row.title,
      excerpt: row.excerpt,
      content: row.content,
      category: row.category,
      readTime: row.read_time,
      featured: row.featured,
      createdAt: row.created_at
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('Get Blogs Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// GET /api/blogs/:id
router.get('/blogs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('SELECT * FROM blogs WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    const row = result.rows[0];
    return res.json({
      id: row.id,
      title: row.title,
      excerpt: row.excerpt,
      content: row.content,
      category: row.category,
      readTime: row.read_time,
      featured: row.featured,
      createdAt: row.created_at
    });
  } catch (error) {
    console.error('Get Blog post Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/blogs
router.post('/blogs', protect, async (req, res) => {
  const { id, title, excerpt, content, category, readTime, featured } = req.body;
  if (!id || !title || !content || !category) {
    return res.status(400).json({ message: 'ID, title, content, and category are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO blogs (id, title, excerpt, content, category, read_time, featured)
      VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *
    `, [id, title, excerpt || '', content, category, readTime || '5 min read', featured || false]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Blog Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/blogs/:id
router.put('/blogs/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { title, excerpt, content, category, readTime, featured } = req.body;

  try {
    const result = await query(`
      UPDATE blogs SET
        title = $1, excerpt = $2, content = $3, category = $4, read_time = $5, featured = $6
      WHERE id = $7 RETURNING *
    `, [title, excerpt, content, category, readTime, featured, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Blog Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/blogs/:id
router.delete('/blogs/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM blogs WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Blog post not found.' });
    }
    return res.json({ message: 'Blog post deleted successfully.' });
  } catch (error) {
    console.error('Delete Blog Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 8. CONTACT SUBMISSION ENDPOINTS
// ==========================================

// POST /api/contact (Public)
router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ ok: false, error: 'Invalid email address.' });
  }

  try {
    await query(`
      INSERT INTO contact_messages (name, email, message)
      VALUES ($1, $2, $3)
    `, [name, email, message]);
    return res.json({ ok: true, message: 'Message received successfully.' });
  } catch (error) {
    console.error('Post Contact Message Error:', error);
    return res.status(500).json({ ok: false, error: 'An unexpected error occurred.' });
  }
});

// GET /api/messages (Admin only)
router.get('/messages', protect, async (req, res) => {
  try {
    const result = await query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return res.json(result.rows);
  } catch (error) {
    console.error('Get Messages Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/messages/:id/read (Admin only)
router.put('/messages/:id/read', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(`
      UPDATE contact_messages SET status = 'read' WHERE id = $1 RETURNING *
    `, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Message not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Mark Message Read Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/messages/:id (Admin only)
router.delete('/messages/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM contact_messages WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Message not found.' });
    }
    return res.json({ message: 'Message deleted successfully.' });
  } catch (error) {
    console.error('Delete Message Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 9. FILE UPLOAD ENDPOINT
// ==========================================

// POST /api/upload
router.post('/upload', protect, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  // Generate URL to access file statically
  const fileUrl = `/uploads/${req.file.filename}`;
  return res.json({ fileUrl, originalName: req.file.originalname });
});

// ==========================================
// 10. BANKING EXPERTISE ENDPOINTS
// ==========================================

// GET /api/expertise
router.get('/expertise', async (req, res) => {
  try {
    const result = await query('SELECT * FROM banking_expertise ORDER BY sort_order ASC, id ASC');
    const mapped = result.rows.map(row => ({
      id: row.id,
      title: row.title,
      description: row.desc_text,
      impact: row.impact,
      stack: row.stack,
      sortOrder: row.sort_order
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('Get Expertise Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/expertise
router.post('/expertise', protect, async (req, res) => {
  const { id, title, description, impact, stack, sortOrder } = req.body;
  if (!id || !title || !description || !impact) {
    return res.status(400).json({ message: 'ID, title, description, and impact are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO banking_expertise (id, title, desc_text, impact, stack, sort_order)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `, [id, title, description, impact, JSON.stringify(stack || []), sortOrder || 0]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Expertise Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/expertise/:id
router.put('/expertise/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { title, description, impact, stack, sortOrder } = req.body;

  try {
    const result = await query(`
      UPDATE banking_expertise SET
        title = $1, desc_text = $2, impact = $3, stack = $4, sort_order = $5
      WHERE id = $6 RETURNING *
    `, [title, description, impact, JSON.stringify(stack || []), sortOrder, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Expertise entry not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Expertise Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/expertise/:id
router.delete('/expertise/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM banking_expertise WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Expertise entry not found.' });
    }
    return res.json({ message: 'Expertise deleted successfully.' });
  } catch (error) {
    console.error('Delete Expertise Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// ==========================================
// 11. STATISTICS ENDPOINTS
// ==========================================

// GET /api/statistics
router.get('/statistics', async (req, res) => {
  try {
    const result = await query('SELECT * FROM statistics ORDER BY sort_order ASC, id ASC');
    const mapped = result.rows.map(row => ({
      id: row.id,
      label: row.label,
      value: row.stat_value, // Map stat_value to value
      suffix: row.suffix,
      sortOrder: row.sort_order
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('Get Statistics Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// POST /api/statistics
router.post('/statistics', protect, async (req, res) => {
  const { label, value, suffix, sortOrder } = req.body;
  if (!label || value === undefined || !suffix) {
    return res.status(400).json({ message: 'Label, value, and suffix are required.' });
  }

  try {
    const result = await query(`
      INSERT INTO statistics (label, stat_value, suffix, sort_order)
      VALUES ($1, $2, $3, $4) RETURNING *
    `, [label, value, suffix, sortOrder || 0]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create Statistics Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// PUT /api/statistics/:id
router.put('/statistics/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { label, value, suffix, sortOrder } = req.body;

  try {
    const result = await query(`
      UPDATE statistics SET
        label = $1, stat_value = $2, suffix = $3, sort_order = $4
      WHERE id = $5 RETURNING *
    `, [label, value, suffix, sortOrder, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Statistics item not found.' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Update Statistics Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

// DELETE /api/statistics/:id
router.delete('/statistics/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM statistics WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Statistics item not found.' });
    }
    return res.json({ message: 'Statistics deleted successfully.' });
  } catch (error) {
    console.error('Delete Statistics Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
