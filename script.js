let r=255;
let g=115;
let b=0;
let darkenAmount=4

function darkenbackgroundcolor()
{
  r = Math.max(0, r - darkenAmount);
  g = Math.max(0, g - darkenAmount);
  

  const newcolor=`rgb(${r},${g},${b})`
  return newcolor
}




const box=document.querySelector('.box')
console.log("Hello world")
for(let i=0;i<64;i++)
{
    const cell=document.createElement('div')
    cell.classList.add('cell')
    box.appendChild(cell); 
}

box.addEventListener('mouseover',(e)=>{
    if(e.target.classList.contains('cell')){
       if(e.target.style.backgroundColor === '')
       {
            e.target.style.backgroundColor =darkenbackgroundcolor()
       }
       else
       {
             e.target.style.backgroundColor = ''
             r=Math.min(255,r+darkenAmount)
             g=Math.min(115,g+darkenAmount)
             
       }
    }
})


document.getElementById('reset').addEventListener('click',()=>{
       document.querySelectorAll('.cell').forEach(cell => cell.style.backgroundColor = '');
       r=255
       g=115
       b=0
})