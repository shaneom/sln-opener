#!/usr/bin/env node

const config = require("./config")
const { loadSolution } = require("./mainMenu")

async function main() {
  const idePaths = await config.getIDEPaths()
  const solutions = config.getSolutions()
  const selectedIDE = await config.selectIDEForSession(idePaths)

  loadSolution(solutions, idePaths, selectedIDE)
}

if (require.main === module) {
  main().catch(error => {
    console.error(`Unable to open solutions: ${error.message}`)
    process.exitCode = 1
  })
}

module.exports = main
