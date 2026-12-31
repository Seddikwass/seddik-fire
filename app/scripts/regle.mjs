// règle le projet Android généré par Capacitor : SDK 36, version, autorisations, icônes, plein écran
import fs from 'node:fs';import path from 'node:path';
const A='android/app/src/main/',rd=f=>fs.readFileSync(f,'utf8'),wr=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)},must=(c,m)=>{if(!c){console.error('ERREUR : '+m);process.exit(1)}};
const pkg=JSON.parse(rd('package.json')),code=parseInt(process.env.CODE||'1',10);
let v=rd('android/variables.gradle');for(const[k,n]of[['minSdkVersion',24],['compileSdkVersion',36],['targetSdkVersion',36]]){v=v.replace(new RegExp(`(${k}\\s*=\\s*)\\d+`),`$1${n}`);must(new RegExp(`${k}\\s*=\\s*${n}`).test(v),k)}wr('android/variables.gradle',v);
let b=rd('android/app/build.gradle');b=b.replace(/versionCode\s+\d+/,`versionCode ${code}`).replace(/versionName\s+"[^"]*"/,`versionName "${pkg.version}"`);must(b.includes(`versionCode ${code}`),'versionCode');wr('android/app/build.gradle',b);
let m=rd(A+'AndroidManifest.xml');
m=m.replace(/<\/manifest>/,`    <uses-permission android:name="android.permission.VIBRATE" />\n    <uses-feature android:glEsVersion="0x00030000" android:required="true" />\n</manifest>`);
m=m.replace(/<application([^>]*)>/,(a,x)=>/android:appCategory/.test(x)?a:`<application android:appCategory="game" android:isGame="true"${x}>`);must(/glEsVersion/.test(m)&&/isGame/.test(m),'manifeste');wr(A+'AndroidManifest.xml',m);
for(const d of fs.readdirSync(A+'res')){const f=A+'res/'+d;if(d.startsWith('drawable'))for(const x of fs.readdirSync(f))if(/^splash\./.test(x))fs.rmSync(f+'/'+x);if(d.startsWith('mipmap'))for(const x of fs.readdirSync(f))if(/^ic_launcher/.test(x))fs.rmSync(f+'/'+x)}
fs.cpSync('native/res',A+'res',{recursive:true});
const J=A+'java/com/seddikwass/parkour/MainActivity.java';must(fs.existsSync(J),J);fs.copyFileSync('native/MainActivity.java',J);console.log('réglages OK, version',pkg.version,'code',code);
