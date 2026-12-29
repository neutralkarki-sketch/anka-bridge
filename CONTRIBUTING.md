# Contributing to AnkaBridge

Bug reports in English or Nepali are welcome. Use invented examples. Never post real student IDs, personal phone numbers or private spreadsheets.

## Report a conversion problem

Open an issue with the input, desired output, actual output and selected mode. For a display problem, include the browser, device and screen width if known.

## Make a small change

1. Create a branch for one fix. Add a minimal example to the tests or explain how to reproduce a visual issue.
2. Edit the source file. For example, the student ID sample lives in the demo template. The generated page gets overwritten on every build.
3. Run `node scripts/build-demo.js` and `node --test` with Node.js 24. Commit the updated page together with the source changes.
4. Open a pull request explaining what changed and which checks you ran.

## Manual browser checklist

- Open the extracted page in airplane mode. Confirm the student number appears as 0042 and Reverse restores ००४२.
- Try Table. Copy the result into a plain text editor and check the columns and rows. Try a spreadsheet with the cells formatted as text.
- Try Large number. Switch the grouping to Western and output to English. Expect 12,345,678.90.
- Enter 1,23 in single number mode. Check for an error and a disabled copy button. Clear the field and try again.
- On a phone, check for horizontal scrolling and clipped buttons. On desktop, navigate and copy using only the keyboard.

## Maintainer checklist

Reproduce reports before changing behavior. Add a regression test when fixing a bug. Ask the reporter to retest the fix. Document any change to accepted number formats in the README. For each release, summarize user-visible changes and known limitations.
