jest.mock("../config")
jest.mock("../mainMenu")

const config = require("../config")
const { loadSolution } = require("../mainMenu")
const main = require("../index")

describe("CLI entry point", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    config.getIDEPaths.mockResolvedValue({ vsPath: "C:/VS/IDE", riderPath: "" })
    config.getSolutions.mockReturnValue([{ path: "C:/Projects/App.sln" }])
    config.selectIDEForSession.mockResolvedValue("vs")
  })

  it("loads IDE configuration, discovers solutions, selects an IDE, and opens the menu", async () => {
    await main()

    expect(config.getIDEPaths).toHaveBeenCalledTimes(1)
    expect(config.getSolutions).toHaveBeenCalledTimes(1)
    expect(config.selectIDEForSession).toHaveBeenCalledWith({
      vsPath: "C:/VS/IDE",
      riderPath: "",
    })
    expect(loadSolution).toHaveBeenCalledWith(
      [{ path: "C:/Projects/App.sln" }],
      { vsPath: "C:/VS/IDE", riderPath: "" },
      "vs"
    )
  })

  it("propagates configuration errors to the caller", async () => {
    config.getIDEPaths.mockRejectedValueOnce(new Error("configuration failed"))

    await expect(main()).rejects.toThrow("configuration failed")
    expect(loadSolution).not.toHaveBeenCalled()
  })
})
