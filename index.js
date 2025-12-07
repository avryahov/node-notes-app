const yargs = require("yargs");
const chalk = require("chalk");
const notes = require("./notes");

yargs.command({
  command: "add",
  describe: "Add new note to list",
  builder: {
    text: {
      describe: "Note text",
      demandOption: true,
      type: "string",
    },
  },
  handler: (argv) => {
    const note = notes.addNote(argv.text);
    console.log(chalk.green(`Note added with ID: ${note.id}`));
  },
});

yargs.command({
  command: "list",
  describe: "Print all notes",
  handler: () => {
    const notesList = notes.getNotes();
    console.log(chalk.blue("Here is the list of notes:"));
    if (notesList.length === 0) {
      console.log(chalk.yellow("No notes found."));
    } else {
      notesList.forEach((note) => {
        console.log(`${note.id} ${note.text}`);
      });
    }
  },
});

yargs.command({
  command: "remove",
  describe: "Remove note by id",
  builder: {
    id: {
      describe: "Note ID",
      demandOption: true,
      type: "string",
    },
  },
  handler: (argv) => {
    const success = notes.removeNote(argv.id);
    if (success) {
      console.log(chalk.green(`Note with ID ${argv.id} removed successfully.`));
    } else {
      console.log(chalk.red(`Note with ID ${argv.id} not found.`));
    }
  },
});

yargs.parse();
