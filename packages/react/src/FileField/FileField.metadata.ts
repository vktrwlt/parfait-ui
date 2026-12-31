import type { ComponentMetadata } from "../metadata.js";

export default {
  usage: {
    useCases: ["attaching a document or a photo to a form"],
    antiPatterns: [
      {
        scenario: "The limits show up only as an error",
        reason: "People prepare a file for nothing",
        alternative: 'Say them first: "PDF, up to 10 MB"',
      },
      {
        scenario: "Trusting `accept` to keep other files out",
        reason: "People can get around it",
        alternative: "Check the file on the server too",
      },
    ],
  },
  examples: {
    Selection: {
      SeveralFiles: "Use it when people attach any number of files, picked or dropped.",
      OneFile: "Use it when only one makes sense, such as a contract. Say which kinds you accept.",
    },
    State: {
      Required: "Use it when the form can't be sent without it. The label gets a star by itself, and the message appears under it.",
      Invalid: "Use it when the value is wrong. Say how to fix it in `errorMessage`, not only that it is wrong.",
      ReadOnly: "Use it to show which files were sent. Name them in `fileNames`.",
      Disabled: "Use it while the control can't be used yet, and the page says why. People can't reach it with the keyboard to find out.",
    },
  },
  composition: {
    anatomy: `<FileField>
  <FileField.Label />
  <FileField.Input />
  <FileField.Description />
  <FileField.Error />
</FileField>`,
    lastResort: "a label with something to press in it, such as a `Link`, or another order",
    partners: ["Form", "ProgressBar"],
  },
  behavior: ["Files can be picked or dropped on it.", "Phones offer the camera and photos too."],
  accessibility: {
    keyboard: {
      "Enter, Space": "Opens the device's own file window",
    },
    notes: [
      "The label, help text and error are read out together with the input. When a form is sent with a mistake, focus goes to the first wrong field, so its error is read out too.",
    ],
  },
  related: {
    Field: "text",
  },
  aiHints: {
    keywords: ["attach", "document", "photo", "drag and drop", "pdf", "attachment"],
    aliases: ["File upload", "File input", "Upload", "Dropzone", "File picker", "File trigger"],
  },
} satisfies ComponentMetadata;
