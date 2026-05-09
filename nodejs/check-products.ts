import 'dotenv/config';
import { getAllProjects } from './server/db';

async function checkProjects() {
  try {
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
    const projects = await getAllProjects();
    console.log('Projects count:', projects.length);
    projects.forEach((project, index) => {
      console.log(`${index + 1}. ID: ${project.id}`);
      console.log(`   Title: ${project.titleAr}`);
      console.log(`   Description: ${project.descriptionAr}`);
      console.log(`   Image: ${project.imageUrl}`);
      console.log(`   Location: ${project.location}`);
      console.log(`   Client: ${project.clientName}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error:', error);
  }
}

checkProjects();