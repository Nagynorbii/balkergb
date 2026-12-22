const fs = require("fs");
const path = require("path");
const output = path.join(process.cwd(),"assets/build-info.json");
fs.writeFileSync(output,JSON.stringify({
	buildTime: Date.now(),
	commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
	commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || null,
	environment: process.env.VERCEL_ENV || "development"
},null,"\t"));