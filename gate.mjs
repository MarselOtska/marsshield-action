import {readFile} from 'node:fs/promises'
export async function gate(env,send=fetch){
 const {MS_URL,MS_TOKEN,MS_REPORT,GITHUB_REPOSITORY:app,GITHUB_SHA:version}=env
 const url=new URL(MS_URL)
 if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!MS_TOKEN||!app||!version)throw Error('Missing credentials, commit or valid HTTPS origin')
 url.pathname='/api/reports'
 url.search=new URLSearchParams({app,version,gate:'1'})
 const body=await readFile(MS_REPORT)
 const response=await send(url,{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+MS_TOKEN,'Content-Type':'application/json'},body,signal:AbortSignal.timeout(60000)})
 if(!response.ok)throw Error('Report submission failed (HTTP '+response.status+')')
 const decision=await response.json()
 if(decision.app!==app||decision.version!==version||decision.allowed!==true)throw Error('Deployment blocked. Review findings and scan coverage in MarsShield.')
 console.log('MarsShield accepted the report and approved the commit.')
}
if(process.env.GITHUB_ACTION_PATH)gate(process.env).catch(e=>{console.error(e.message);process.exitCode=1})
