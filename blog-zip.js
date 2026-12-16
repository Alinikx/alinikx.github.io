/* Small dependency-free ZIP writer. Stored entries, UTF-8 filenames, CRC32. */
(function(root){
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
const crc32=b=>{let c=0xffffffff;for(const x of b)c=table[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0};
function create(entries){
 const encoder=new TextEncoder(),blocks=[],central=[],names=new Set();let offset=0,centralSize=0;
 if(entries.length>65535)throw Error('Troppi file nello ZIP');
 for(const [name,value] of entries){
  if(!/^(?:blog-posts\.js|articles\/article-[a-z0-9-]+\.html)$/.test(name)||names.has(name))throw Error('Percorso ZIP non valido o duplicato: '+name);
  names.add(name);const n=encoder.encode(name),data=encoder.encode(value),crc=crc32(data);
  if(offset+data.length+30+n.length>0xffffffff)throw Error('Archivio troppo grande');
  const local=new Uint8Array(30+n.length),v=new DataView(local.buffer);
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,n.length,true);local.set(n,30);
  const c=new Uint8Array(46+n.length),d=new DataView(c.buffer);
  d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,33,true);d.setUint32(16,crc,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true);c.set(n,46);
  blocks.push(local,data);central.push(c);offset+=local.length+data.length;centralSize+=c.length;
 }
 if(offset+centralSize+22>0xffffffff)throw Error('Archivio troppo grande');
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true);
 return new Blob([...blocks,...central,end],{type:'application/zip'});
}
root.BlogZip={create};
})(typeof window==='undefined'?globalThis:window);
