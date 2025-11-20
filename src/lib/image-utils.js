export function resizeImageFile(file, maxSize = 1000, quality = 0.6){
  return new Promise((resolve,reject)=>{
    const reader = new FileReader()
    reader.onload = (e)=>{
      const img = new Image()
      img.onload = ()=>{
        let {width,height} = img
        if(width>height){ if(width>maxSize){ height = height*maxSize/width; width = maxSize }}
        else{ if(height>maxSize){ width = width*maxSize/height; height = maxSize }}
        const canvas = document.createElement('canvas')
        canvas.width = width; canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img,0,0,width,height)
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        resolve(dataUrl)
      }
      img.onerror = reject
      img.src = e.target.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
