import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const DIST_DIR = path.join(process.cwd(), 'dist');

function runCommand(command: string): void {
  try {
    console.log(`🚀 Running: ${command}`);
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ Command completed: ${command}`);
  } catch (error) {
    console.error(`❌ Command failed: ${command}`);
    console.error(error);
    process.exit(1);
  }
}

function checkEnvironmentVariables(): void {
  console.log('🔍 Checking environment variables...');
  
  const requiredVars = ['NODE_ENV', 'PORT'];
  const productionRequiredVars = ['DATABASE_URL', 'JWT_SECRET'];
  const missingVars = [];
  const missingProductionVars = [];
  
  // Check basic required variables
  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      missingVars.push(varName);
    }
  }
  
  // Check production-specific variables
  if (process.env.NODE_ENV === 'production') {
    for (const varName of productionRequiredVars) {
      if (!process.env[varName]) {
        missingProductionVars.push(varName);
      }
    }
  }
  
  if (missingVars.length > 0) {
    console.error(`❌ Missing required environment variables: ${missingVars.join(', ')}`);
    process.exit(1);
  }
  
  if (missingProductionVars.length > 0) {
    console.error(`❌ Missing production environment variables: ${missingProductionVars.join(', ')}`);
    process.exit(1);
  }
  
  console.log('✅ All required environment variables are set');
}

function cleanDist(): void {
  console.log('🧹 Cleaning dist directory...');
  
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
    console.log('✅ Dist directory cleaned');
  }
}

function checkBuildOutput(): void {
  console.log('🔍 Checking build output...');
  
  const requiredFiles = [
    { file: 'index.js', path: path.join(DIST_DIR, 'index.js') },
    { file: 'index.html', path: path.join(DIST_DIR, 'public', 'index.html') }
  ];
  const missingFiles = [];
  
  for (const { file, path: filePath } of requiredFiles) {
    if (!fs.existsSync(filePath)) {
      missingFiles.push(file);
    }
  }
  
  if (missingFiles.length > 0) {
    console.error(`❌ Missing build files: ${missingFiles.join(', ')}`);
    process.exit(1);
  }
  
  console.log('✅ All required build files are present');
}

async function deploy() {
  try {
    console.log('🚀 Starting deployment process...');
    
    // Check environment
    checkEnvironmentVariables();
    
    // Clean previous build
    cleanDist();
    
    // Install dependencies
    console.log('📦 Installing dependencies...');
    if (fs.existsSync('node_modules') && fs.existsSync('package-lock.json')) {
      console.log('📦 node_modules exists, running npm install to ensure dependencies are up to date...');
      runCommand('npm install');
    } else {
      console.log('📦 Installing fresh dependencies...');
      runCommand('npm install');
    }
    
    // Run type checking
    runCommand('npm run check');
    
    // Run tests
    console.log('🧪 Running tests...');
    runCommand('npm run test:build');
    
    // Build the application
    runCommand('npm run build');
    
    // Check build output
    checkBuildOutput();
    
    // Run database migrations if DATABASE_URL is set
    if (process.env.DATABASE_URL) {
      console.log('🗄️ Running database migrations...');
      try {
        runCommand('npm run db:migrate');
        console.log('✅ Database migrations completed successfully');
      } catch (error) {
        console.error('❌ Database migration failed:', error);
        console.error('💡 Please ensure:');
        console.error('   - Database server is running and accessible');
        console.error('   - DATABASE_URL is correct and valid');
        console.error('   - Database user has sufficient permissions');
        throw error;
      }
    } else {
      console.log('⚠️ DATABASE_URL not set, skipping database migrations');
    }
    
    console.log('🎉 Deployment completed successfully!');
    console.log('📝 Next steps:');
    console.log('   1. Set environment variables in production');
    console.log('   2. Start the application with: npm start');
    console.log('   3. Monitor logs and performance');
    
  } catch (error) {
    console.error('❌ Deployment failed:', error);
    process.exit(1);
  }
}

deploy().catch(console.error);