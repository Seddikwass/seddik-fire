const L=await (await fetch('http://127.0.0.1:9222/json')).json();const t=L.find(x=>x.url.includes('appassets'))||L[0];
const w=new WebSocket(t.webSocketDebuggerUrl);setTimeout(()=>{console.log('delai');process.exit(1)},15000);
w.onopen=()=>w.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:process.argv[2],returnByValue:true,awaitPromise:true}}));
w.onmessage=m=>{const r=JSON.parse(m.data);if(r.id==1){console.log(String(r.result?.result?.value??r.result?.exceptionDetails?.exception?.description??''));process.exit(0)}};
