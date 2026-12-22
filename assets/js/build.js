const fs = require("fs");
fs.writeFileSync("../build-info.json",JSON.stringify({
	buildTime: Date.now(),
	commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
	commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || null,
	environment: process.env.VERCEL_ENV || "development"
},null,"\t"));