// mergeGeometries needs one common indexing scheme. Preserve shared
// vertices on detailed hulls and only add indices to the unindexed parts.
export function indexed(geometry){
  if(!geometry.index){
    const n=geometry.attributes.position.count
    const indices=new Array(n)
    for(let i=0;i<n;i++)indices[i]=i
    geometry.setIndex(indices)
  }
  return geometry
}
