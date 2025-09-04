import path from "path";
import { RootService } from "typexpress";
import { fileURLToPath } from 'url';
import { FsService } from "./FsService.js";
import { Actions, FsType } from "./types.js";



const __dirname = path.dirname(fileURLToPath(import.meta.url));
let root: RootService

beforeEach(async () => {
	root = await RootService.Start({
		class: "fs",
		baseDir: path.join(__dirname, "./"),
	})
})

afterAll(async () => {
	await RootService.Stop(root)

})

test("create dir and files", async () => {
	const fss = root.nodeByPath<FsService>("/fs")!
	expect(fss).toBeInstanceOf(FsService)

	let res = await fss.execute({
		type: Actions.NEW_DIR,
		payload: "./testDir",
	})

	expect(res).toEqual({ name: "testDir", type: FsType.DIR, parent: "" })
})
