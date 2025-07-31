let draw_flag=true,count;
window.onload=function()//displays what should be displayed after loading the webpage for the 1st time & after reloading
{
    count=0;
    container.style.gridTemplateColumns='repeat(16, 1fr)';
    container.style.gridTemplateRows='repeat(16, 1fr)';
    for(let i=1;i<=256;i++)
        {
            let div=document.createElement("div");
            div.className="cells";
            document.getElementById("container").appendChild(div);
        }
    document.getElementById('brush').style.backgroundColor='green';
    let drawing=false;
    cells=document.querySelectorAll('.cells');
    document.addEventListener('mousedown',()=>drawing=true);
    document.addEventListener('mouseup',()=>drawing=false);
    cells.forEach(cell=>{
        cell.addEventListener('mouseover',()=>{
            if(drawing)
                if(draw_flag)
                {
                    let color=document.getElementById("Color").value;
                    cell.style.backgroundColor=color;
                    count++;
                }
                else
                {
                    cell.style.backgroundColor='white';
                    count--;
                }
        });
    });
}
function throttle(func, delay) {
  let lastCall = 0;
  return function(...args) {
    const now = (new Date).getTime();
    if (now - lastCall < delay) {
      return;
    }
    lastCall = now;
    return func(...args);
  };
}
function submit()
{
    let no=document.getElementById("Number").value;
    if(no==="")
        alert("Please enter a number!");
    else if(no>100)
        alert("Please enter a number NOT greater than 100!");
    else if(no<=0)
        alert("Please enter a positive number!");
    else
    {
        let cells=document.querySelectorAll('.cells');
        cells.forEach(cells=>cells.remove());
        container.style.gridTemplateColumns=`repeat(${no}, 1fr)`;//usage of backticks instead of single quotes is very necessary to pass the proper values here
        container.style.gridTemplateRows=`repeat(${no}, 1fr)`;
        for(let i=1;i<=no*no;i++)
        {
            let div=document.createElement("div");
            div.className="cells";
            document.getElementById("container").appendChild(div);
        }
        let drawing=false;
        cells=document.querySelectorAll('.cells');
        document.addEventListener('mousedown',()=>drawing=true);
        document.addEventListener('mouseup',()=>drawing=false);
        const throttledPaint = throttle(function(cell) {
        if(draw_flag)
        {
            let color=document.getElementById("Color").value;
            cell.style.backgroundColor=color;
            count++;
        }
        else
        {
            cell.style.backgroundColor='white';
            count--;
        }
    },8);
    cells.forEach(cell=>{
        cell.addEventListener('mouseover',()=>{
            if(drawing)
                throttledPaint(cell);
        });
    });
    }
}
function erase()
{
    draw_flag=false;
    document.getElementById('eraser').style.backgroundColor='green';
    document.getElementById('brush').style.backgroundColor='lightgray';
}
function brush()
{
    draw_flag=true;
    document.getElementById('eraser').style.backgroundColor='lightgray';
    document.getElementById('brush').style.backgroundColor='green';
}
function clearGrid()
{
    if(count>0)
    {
        if(confirm("Are you SURE you want to clear the grid?"))
        {
            let cells=document.querySelectorAll('.cells');
            cells.forEach(cell=>{
                cell.style.backgroundColor='white';
            });
            count=0;
        }
    }
    else
        alert("The grid is already empty.");
}