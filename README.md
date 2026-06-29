# Task Manager

Simple task manager app I built using HTML, CSS and JS. Basically a to-do list where you can add tasks, mark them done, and delete them.

## What it does

- add tasks
- mark them as completed (just click on the checkbox or the task itself)
- delete tasks you dont need anymore
- shows how many tasks are left
- everything updates instantly, no page reloads or anything

## Files

- index.html - the structure
- style.css - styling
- script.js - all the js logic

Kept everything separate (no inline css/js) since thats usually the cleaner way to do it.

## Running it

Theres nothing to install, just open index.html in your browser and it should work. Tested on chrome, should be fine on other browsers too.

## How I built it

Tasks are stored in a normal js array, each task is just an object with text and completed (true/false). When you add a task it pushes into the array then calls renderTasks() which clears the list and redraws everything from scratch. Probably not the most efficient way to do it but it works fine for this size of app and was way easier to wrap my head around than trying to update individual list items.

Clicking the checkbox (or the text) flips completed to true/false and adds the strikethrough style. Delete just removes that task from the array using splice.

## Things I'd add if I had more time

- localStorage so tasks dont disappear when you refresh (this was the main thing i didnt get to)
- editing a task after adding it
- maybe sort by completed/pending

## Built with

HTML, CSS, JavaScript.