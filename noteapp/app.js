const { addNote, removeNote, listNotes, readNote } = require('./notes');

const argv = process.argv.slice(2);

// simple helper to display usage
const printUsage = () => {
  console.log('Usage:');
  console.log('  node app.js add "<title>" "<body>"     - Add a note');
  console.log('  node app.js remove "<title>"            - Remove a note');
  console.log('  node app.js list                        - List all notes');
  console.log('  node app.js read "<title>"              - Read a note');
  console.log('  node app.js help                        - Show this help');
};

if (argv.length === 0) {
  printUsage();
  process.exit(0);
}

const cmd = argv[0];

switch (cmd) {
  case 'add': {
    const title = argv[1];
    const body = argv[2];
    if (!title || !body) {
      console.log('Error: add requires title and body');
      printUsage();
      break;
    }
    const res = addNote(title, body);
    if (res.success) {
      console.log('Note added:', res.note.title);
    } else {
      console.log('Failed to add note:', res.message);
    }
    break;
  }

  case 'remove': {
    const title = argv[1];
    if (!title) {
      console.log('Error: remove requires title');
      printUsage();
      break;
    }
    const res = removeNote(title);
    if (res.success) console.log('Note removed:', title);
    else console.log('Failed to remove note:', res.message);
    break;
  }

  case 'list': {
    const notes = listNotes();
    if (notes.length === 0) {
      console.log('No notes yet.');
      break;
    }
    console.log(`Listing ${notes.length} note(s):`);
    notes.forEach((n, i) => {
      console.log(`${i + 1}. ${n.title}  (${n.createdAt || 'no-date'})`);
    });
    break;
  }

  case 'read': {
    const title = argv[1];
    if (!title) {
      console.log('Error: read requires title');
      printUsage();
      break;
    }
    const res = readNote(title);
    if (!res.success) {
      console.log('Failed to read note:', res.message);
    } else {
      console.log('Title:', res.note.title);
      console.log('Body:', res.note.body);
      console.log('Created:', res.note.createdAt || 'N/A');
    }
    break;
  }

  case 'help':
    printUsage();
    break;

  default:
    console.log('Unknown command:', cmd);
    printUsage();
    break;
}
