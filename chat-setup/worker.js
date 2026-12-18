// Cloudflare Worker + Durable Object: forwards encrypted chat frames only. Never stores or decrypts anything.
// patient -> staff sockets only; staff -> patient sockets only (patients never see each other's traffic).
export class Room{
  constructor(s){this.s=s}
  async fetch(r){
    var [c,s]=Object.values(new WebSocketPair()),st=new URL(r.url).pathname.endsWith("/staff");
    this.s.acceptWebSocket(s,[st?"staff":"patient"]);
    return new Response(null,{status:101,webSocket:c})}
  webSocketMessage(ws,m){
    if(typeof m!=="string"||m.length>16384)return;
    var to=this.s.getTags(ws)[0]==="staff"?"patient":"staff";
    for(var o of this.s.getWebSockets(to))try{o.send(m)}catch(e){}}}
export default{async fetch(r,env){
  if(r.headers.get("Upgrade")!=="websocket")return new Response("Expected WebSocket",{status:426});
  if(r.headers.get("Origin")!=="https://www.kfo-geldern.de")return new Response("Forbidden",{status:403});
  if(new URL(r.url).pathname.endsWith("/staff")&&!r.headers.get("Cf-Access-Jwt-Assertion"))return new Response("Unauthorized",{status:401});
  return env.ROOM.get(env.ROOM.idFromName("main")).fetch(r)}}
