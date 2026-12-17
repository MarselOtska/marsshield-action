import {gate} from './gate.mjs'
import assert from 'node:assert/strict'
const env={MS_URL:'https://example.org',MS_TOKEN:'fixture',MS_REPORT:new URL('./README.md',import.meta.url),GITHUB_REPOSITORY:'demo/app',GITHUB_SHA:'abc'}
const decision={app:'demo/app',version:'abc',allowed:true}
await gate(env,async()=>Response.json(decision))
for(const reply of [{},{...decision,allowed:false},{...decision,version:'other'}])await assert.rejects(gate(env,async()=>Response.json(reply)))
await assert.rejects(gate(env,async()=>new Response(null,{status:503})))
await assert.rejects(gate({...env,MS_URL:'http://example.org'}))
