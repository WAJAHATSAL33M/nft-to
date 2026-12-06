// Node.js hosting entry point; compatible with hosts loading the entry asynchronously.
import('./server/index.js').catch(error=>{console.error('Startup failed:',error.code||error.name,error.message);process.exitCode=1});
