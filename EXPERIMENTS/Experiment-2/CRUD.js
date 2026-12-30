import fs from 'fs/promises';

const fileName = 'student.txt';

async function createFile() {
  await fs.writeFile(
    fileName,
    'Name: Harsh Tyagi\nRoll No: 2500320100534\nClass: CSE-21\n',
    'utf-8'
  );
  console.log('1. File created successfully.');
}

async function readFile() {
  const data = await fs.readFile(fileName, 'utf-8');
  console.log('2. File Content:\n' + data);
}

async function updateFile() {
  await fs.appendFile(fileName, 'Course: B.Tech (FSD Workshop-I)\n', 'utf-8');
  const updated = await fs.readFile(fileName, 'utf-8');
  console.log('3. File Updated:\n' + updated);
}

async function deleteFile() {
  await fs.unlink(fileName);
  console.log('4. File deleted successfully.');
}

async function main() {
  try {
    await createFile();
    await readFile();
    await updateFile();
    await deleteFile();
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();
