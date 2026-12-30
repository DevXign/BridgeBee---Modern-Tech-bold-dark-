import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import {
  SEED_BLOG_POSTS,
  SEED_COURSES,
  SEED_JOBS,
  SEED_LANDING_PAGES,
  SEED_PROJECTS,
} from '@bridgebee/shared';
import { env } from '../config/env';
import { AdminUser, BlogPost, Course, Job, LandingPage, Project } from '../models';

async function runSeed() {
  await mongoose.connect(env.mongodbUri);
  console.log('[seed] Connected to MongoDB');

  for (const course of SEED_COURSES) {
    await Course.updateOne({ slug: course.slug }, { $set: course }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SEED_COURSES.length} courses`);

  for (const project of SEED_PROJECTS) {
    await Project.updateOne({ slug: project.slug }, { $set: project }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SEED_PROJECTS.length} projects/case studies`);

  for (const job of SEED_JOBS) {
    await Job.updateOne({ slug: job.slug }, { $set: job }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SEED_JOBS.length} sample open roles`);

  for (const post of SEED_BLOG_POSTS) {
    await BlogPost.updateOne({ slug: post.slug }, { $set: post }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SEED_BLOG_POSTS.length} blog posts`);

  for (const lp of SEED_LANDING_PAGES) {
    await LandingPage.updateOne({ slug: lp.slug }, { $set: lp }, { upsert: true });
  }
  console.log(`[seed] Upserted ${SEED_LANDING_PAGES.length} campaign landing pages`);

  const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@bridgebee.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'ChangeMeNow!2026';
  const adminName = process.env.ADMIN_NAME ?? 'BridgeBee Admin';

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: 'admin',
    });
    console.log(`[seed] Created admin user: ${adminEmail}`);
  } else {
    console.log(`[seed] Admin user already exists: ${adminEmail}`);
  }

  await mongoose.disconnect();
  console.log('[seed] Done');
}

runSeed().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});
