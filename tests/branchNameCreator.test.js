import { branchNameCreator } from "../dist/utils/branchNameCreator.js"
import { describe, it } from "node:test"
import { equal } from "node:assert"

const mockData = {
	project: "Adecco CDX",
	ticket: "ADECCOCDX-928",
	title: '"Buzzwords" Feature (all brands, all landingpages)',
	branchInputValue: "$2-$3",
	charReplacerValue: "-",
}

describe("branchNameCreator", () => {
	it("return correct name", () => {
		const branchName = branchNameCreator({ ...mockData })
		const expected =
			'ADECCOCDX-928-"Buzzwords"-Feature-(all-brands,-all-landingpages)'
		equal(branchName, expected)
	})

	it("includes type from $0", () => {
		const branchName = branchNameCreator({
			...mockData,
			type: "fix",
			branchInputValue: "$0/$2-$3",
		})
		const expected =
			'fix/ADECCOCDX-928-"Buzzwords"-Feature-(all-brands,-all-landingpages)'
		equal(branchName, expected)
	})

	it("defaults $0 to empty string when type is omitted", () => {
		const branchName = branchNameCreator({
			...mockData,
			branchInputValue: "$0$2-$3",
		})
		const expected =
			'ADECCOCDX-928-"Buzzwords"-Feature-(all-brands,-all-landingpages)'
		equal(branchName, expected)
	})

	it("uses the configured divider for ampersands and adjacent spaces", () => {
		const branchName = branchNameCreator({
			...mockData,
			title: "R&D & QA",
			charReplacerValue: "_",
		})
		equal(branchName, "ADECCOCDX-928-R_D_QA")
	})

	it("removes ampersands when the divider is empty", () => {
		const branchName = branchNameCreator({
			...mockData,
			title: "R&D",
			charReplacerValue: "",
		})
		equal(branchName, "ADECCOCDX-928-RD")
	})
})
