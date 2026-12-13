import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {mkdir,readFile,readdir,writeFile} from "node:fs/promises";
import {legacyCountries,olderCatalogue} from "./qs-inventar.mjs";
import {chromium} from "playwright-core";

const root=new URL("../../",import.meta.url);
const cache=new URL("node_modules/.cache/laender-qs/",root);
const catalog=new URL("src/catalog/ausbau/",root);
const rows=[];
for(const file of (await readdir(catalog)).filter(name=>name.endsWith(".json")).sort()){
  rows.push(...JSON.parse(await readFile(new URL(file,catalog),"utf8")));
}
const all=[...new Set([...legacyCountries,...rows.map(row=>row.country)])].sort();
const selected=process.argv.slice(2).map(code=>code.toUpperCase());
const countries=selected.length?[...new Set(selected)]:all;
for(const country of countries)assert(all.includes(country),"Unknown country code "+country);
await mkdir(cache,{recursive:true});
const idOf=row=>row.key??row.country.toLowerCase()+"-"+row.id;
const pathOf=row=>row.path??"laender/"+row.country.toLowerCase()+"/"+row.id+".glb";

async function inspectBundle(file,country,models){
  const html=await readFile(file,"utf8");
  const data=html.match(/<script[^>]*\bid="models"[^>]*>([\s\S]*?)<\/script>/);
  assert(data,"Embedded GLB collection is missing");
  const bundle=JSON.parse(data[1]);
  assert.deepEqual(Object.keys(bundle).sort(),models.map(pathOf).sort(),"Embedded GLB inventory");
  const older=legacyCountries.includes(country);
  const sizes=older?Object.fromEntries(models.map(row=>[row.id,row.dimensions])):JSON.parse(await readFile(new URL("src/catalog/ausbau-masse/"+country+".json",root),"utf8"));
  assert.deepEqual(Object.keys(sizes).sort(),models.map(row=>row.id).sort(),"Measured inventory");
  const exports={};
  for(const row of models){
    const id=idOf(row),path=pathOf(row),buffer=await readFile(new URL("public/assets/xr/"+path,root));
    assert(buffer.length<=4*1024*1024,id+" exceeds 4 MiB");
    assert(Buffer.from(bundle[path],"base64").equals(buffer),id+" differs from downloadable GLB");
    exports[id]={file:path,bytes:buffer.length,sha256:createHash("sha256").update(buffer).digest("hex")};
    assert.equal(buffer.toString("ascii",0,4),"glTF",id+" GLB magic");
    assert.equal(buffer.readUInt32LE(8),buffer.length,id+" GLB length");
    const gltf=JSON.parse(buffer.toString("utf8",20,20+buffer.readUInt32LE(12)));
    const node=gltf.nodes.find(n=>n.mesh!==undefined),extras=node?.extras;
    if(!older||extras?.dimensions){
      if(country!=="AT")assert.equal(extras?.source,row.source,id+" GLB source");
      assert.equal(extras.unit,"m",id+" GLB unit");
      assert.deepEqual(extras.dimensions,sizes[row.id],id+" GLB dimensions");
    }
    assert(new URL(row.source).protocol==="https:",id+" requires a secure source link");
  }
  return {sizes,exports,pageSha256:createHash("sha256").update(html).digest("hex")};
}

// Observe the actual scene and camera through Three.js' public devtools event hook.
function observeViewer(){
  const events=new EventTarget();
  window.__THREE_DEVTOOLS__=events;
  events.addEventListener("observe",event=>{
    const scene=event.detail;
    if(!scene.isScene)return;
    const original=scene.onAfterRender;
    scene.onAfterRender=function(renderer,rendered,camera,...rest){
      window.catalogueFrame={renderer,scene:rendered,camera};
      return original.call(this,renderer,rendered,camera,...rest);
    };
  });
}
function inspectFrame({compare,dimensions,tolerance}){
  const {scene,camera,renderer}=window.catalogueFrame??{};
  if(!renderer)throw Error("No WebGL frame rendered");
  const objects=[];
  scene.traverse(o=>{if(o.isMesh)objects.push(o);});
  const model=scene.children.find(o=>o.isGroup)?.children[0];
  if(!model)throw Error("Exhibit mesh is missing");
  const bounds=o=>{
    o.geometry.computeBoundingBox();
    return o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  };
  const close=(value,want,label)=>{if(!Number.isFinite(value)||Math.abs(value-want)>.001)throw Error(label+" = "+value+", expected "+want);};
  const mesh=objects[0];
  const box=bounds(mesh).setFromObject(model,true);
  const physical=[box.max.x-box.min.x,box.max.z-box.min.z,box.max.y-box.min.y];
  physical.forEach((value,i)=>{if(!Number.isFinite(value)||Math.abs(value-dimensions[i])>tolerance)throw Error("Exhibit dimension "+i+" = "+value+", expected "+dimensions[i]);});
  close(box.min.y,0,"Exhibit ground height");
  const occupied=[box];
  for(const [name,expected] of [["Person",{y:1.75}],["Pkw",{x:4.5}],["Wohnhaus",{x:10,z:8,y:7.2}]]){
    const mesh=objects.find(o=>o.name===name);
    if(Boolean(mesh)!==compare)throw Error(name+" visibility disagrees with comparison state");
    if(!mesh)continue;
    const ref=bounds(mesh);
    close(ref.min.y,0,name+" ground height");
    for(const [axis,n] of Object.entries(expected))close(ref.max[axis]-ref.min[axis],n,name+" "+axis);
    if(occupied.some(other=>other.intersectsBox(ref)))throw Error(name+" overlaps another exhibit");
    occupied.push(ref);
  }

  // Compare two renderings at the same camera pose. This distinguishes a rendered exhibit
  // from the grid or reference objects, even when WebGL started but the exhibit is invisible.
  const snapshot=document.createElement("canvas");snapshot.width=250;snapshot.height=168;
  const ctx=snapshot.getContext("2d",{willReadFrequently:true});
  const pixels=()=>{renderer.render(scene,camera);ctx.drawImage(renderer.domElement,0,0,snapshot.width,snapshot.height);
    return ctx.getImageData(0,0,snapshot.width,snapshot.height).data;};
  const previous=model.visible;
  let background;
  try{model.visible=false;background=pixels();}finally{model.visible=previous;}
  const full=pixels();let different=0;
  for(let i=0;i<full.length;i+=4)if(Math.abs(full[i]-background[i])+Math.abs(full[i+1]-background[i+1])+Math.abs(full[i+2]-background[i+2])>10)different++;
  if(different<2)throw Error("Exhibit covers only "+different+" visible pixels");
  const catalogueView={img:snapshot.toDataURL("image/jpeg",.86),view:compare?"Maßstab":"Einzelmodell"};
  if(compare)return [catalogueView];

  // Fixed model axes give comparable silhouettes even when the catalogue's opening
  // perspective is customised. Fit the eight world-space corners for each direction.
  const centre=box.getCenter(camera.position.clone()),pos=camera.position.clone(),orientation=camera.quaternion.clone();
  const near=camera.near,far=camera.far,images=[catalogueView];
  const tangent=Math.tan(camera.fov*Math.PI/360);
  try{
    for(const [label,x,y,z] of [["−Z",0,.025,-1],["+X",1,.025,0],["+Z",0,.025,1],["Oben",0,1,.001]]){
      const dir=pos.clone().set(x,y,z).normalize(),right=pos.clone().crossVectors(camera.up,dir).normalize();
      const up=pos.clone().crossVectors(dir,right);
      let distance=0;
      for(const a of [box.min.x,box.max.x])for(const b of [box.min.y,box.max.y])for(const c of [box.min.z,box.max.z]){
        const d=pos.clone().set(a,b,c).sub(centre);
        distance=Math.max(distance,d.dot(dir)+Math.max(Math.abs(d.dot(right))/(camera.aspect*tangent),Math.abs(d.dot(up))/tangent));
      }
      distance*=1.15;
      camera.position.copy(centre).addScaledVector(dir,distance);camera.lookAt(centre);
      camera.near=Math.max(.0001,distance*.0001);camera.far=Math.max(250,distance*10);camera.updateProjectionMatrix();
      model.visible=false;const empty=pixels();model.visible=true;const visible=pixels();
      let coverage=0;
      for(let i=0;i<visible.length;i+=4)if(Math.abs(visible[i]-empty[i])+Math.abs(visible[i+1]-empty[i+1])+Math.abs(visible[i+2]-empty[i+2])>10)coverage++;
      if(coverage<2)throw Error(label+" has only "+coverage+" visible pixels");
      images.push({view:label,img:snapshot.toDataURL("image/jpeg",.86)});
    }
  }finally{
    model.visible=previous;camera.position.copy(pos);camera.quaternion.copy(orientation);
    camera.near=near;camera.far=far;camera.updateProjectionMatrix();renderer.render(scene,camera);
  }
  return images;
}
async function contactSheet(page,country,cards){
  const data=await page.evaluate(async cards=>{
    const cv=document.createElement("canvas"),cw=252,ch=192,cols=6;
    cv.width=cw*cols;cv.height=ch*Math.ceil(cards.length/cols);
    const ctx=cv.getContext("2d");ctx.fillStyle="#273634";ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle="#fff";ctx.font="13px sans-serif";
    for(const [index,card] of cards.entries()){
      const x=index%cols*cw,y=Math.floor(index/cols)*ch,img=new Image();img.src=card.img;await img.decode();
      ctx.drawImage(img,x,y);ctx.fillText(card.label,x+4,y+185,cw-9);
    }
    return cv.toDataURL("image/jpeg",.89).split(",")[1];
  },cards);
  await writeFile(new URL(country+".jpg",cache),Buffer.from(data,"base64"));
}
async function inspectCountry(browser,country){
  const inventory=legacyCountries.includes(country)?await olderCatalogue(country):{page:country+"-Designstudien.html",rows:rows.filter(row=>row.country===country)};
  const file=new URL(inventory.page,root),models=inventory.rows;
  const {sizes,exports,pageSha256}=await inspectBundle(file,country,models);
  const context=await browser.newContext({offline:true,viewport:{width:1100,height:680},reducedMotion:"reduce"});
  try{
    await context.addInitScript(observeViewer);
    const page=await context.newPage(),faults=[],requests=[],cards=[];
    page.on("pageerror",e=>faults.push(e.message));
    page.on("request",r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
    page.setDefaultTimeout(15000);
    await page.goto(file.href+"?lang=de");
    const model=page.locator("#model"),compare=page.locator("#compare"),lang=page.locator("#language");
    await page.addStyleTag({content:"#stage{width:500px;height:336px}"});
    assert.deepEqual((await model.locator("option").evaluateAll(a=>a.map(o=>o.value))).sort(),models.map(idOf).sort(),"Model picker inventory");
    for(const row of models){
      const id=idOf(row),dimensions=sizes[row.id];
      try{
        await model.selectOption(id);
        await page.waitForFunction(id=>document.getElementById("stage")?.dataset.loaded===id,id);
        for(const language of ["de","en"]){
          await lang.selectOption(language);
          const en=language==="en";
          assert.equal(await page.locator("#title").innerText(),en?row.nameEn:row.name);
          assert.equal(await page.locator("#description").innerText(),en?row.descriptionEn:row.description);
          assert.equal(await page.locator("#source").evaluate(a=>a.href),new URL(row.source).href);
          const formatter=new Intl.NumberFormat(en?"en-GB":"de-AT",{maximumFractionDigits:2});
          assert((await page.locator("#dimensions").innerText()).endsWith(dimensions.map(v=>formatter.format(v)).join(" × ")+" m"),"Dimension label");
        }
        for(const enabled of [false,true]){
          if(enabled)await compare.click();
          assert.equal(await compare.getAttribute("aria-pressed"),String(enabled));
          assert.equal(await page.locator("#references").isVisible(),enabled);
          const tolerance=row.path?.startsWith("country-series/") ? .006 : .001;
          const images=await page.evaluate(inspectFrame,{compare:enabled,dimensions,tolerance});
          for(const {img,view} of images)cards.push({img,label:row.name+" · "+view});
        }
        await compare.click();
      }catch(e){throw new Error(id+" — "+e.message,{cause:e});}
    }
    assert.deepEqual(faults,[],"Browser errors");
    assert.deepEqual(requests,[],"Requests outside the offline file");
    await contactSheet(page,country,cards);
    await writeFile(new URL(country+"-pruefung.json",cache),JSON.stringify({
      country,page:inventory.page,pageSha256,checkedAt:new Date().toISOString(),browser:browser.version(),viewsPerModel:6,languages:["de","en"],exports
    },null,2)+"\n");
    console.log(country+" · "+models.length+" models · DE/EN · "+cards.length+" rendered views");
  }finally{await context.close();}
}
const browser=await chromium.launch({channel:"chrome",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
  for(const country of countries){
    try{await inspectCountry(browser,country);}
    catch(error){console.error(country+" offline QA failed:",error.message);process.exitCode=1;}
  }
}finally{await browser.close();}
