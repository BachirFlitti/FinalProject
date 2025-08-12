let properties=[];
function addProperty(){
    let name=document.getElementById("name").value.trim();
    let address=document.getElementById("add").value.trim();
    if(name&&address){
        properties.push({name,address});
        console.log("Properties:",properties);
        document.getElementById("dataProps").innerHTML=
        properties.map(p=>`${p.name}-${p.address}`).join('<br>');
    }
}